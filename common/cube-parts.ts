import { add, cos, type Exact, mul, type Num, scale, sin, toExact } from "./num-root.ts";
import { type Print, type PrintCount, printList, printTuple, printValue, type Value } from "./print.ts";

/** Rodzaj bryły: sześcian, ośmiościan, czworościan foremny, czworościan z reszty. */
export type Body = "hex" | "oct" | "tet" | "res";

export type Lambda = number | "λ";

export type Xyz<T> = readonly [ x: T, y: T, z: T ];

/** Punkt z `.print`. */
export type Point = Xyz<Exact> & Print;

/** Lista z `.print` i `.printCount`. */
export type List<T> = readonly T[] & Print & PrintCount;

/** Punkt kostki przed obrotem, w połówkach λ, liczony od środka kostki. */
type Local = Xyz<-1 | 0 | 1>;

const SIGNS = [ -1, 1 ] as const;

const CORNERS: readonly Local[] = SIGNS.flatMap( (x) =>
	SIGNS.flatMap( (y) => SIGNS.map( (z): Local => [ x, y, z ] ) )
);

/** Wierzchołki wszystkich brył. Kolejność na liście nie jest nazwą. */
const VERTICES: Readonly<Record<Body, readonly ( readonly Local[] )[]>> = {
	// 1 sześcian: 8 narożników
	hex: [ CORNERS ],

	// 1 ośmiościan: 6 środków ścian sześcianu
	oct: [ SIGNS.flatMap( (s): Local[] => [ [ s, 0, 0 ], [ 0, s, 0 ], [ 0, 0, s ] ] ) ],

	// 8 czworościanów foremnych: ściana ośmiościanu + narożnik sześcianu
	tet: CORNERS.map( ( [ x, y, z ] ): Local[] => [ [ x, 0, 0 ], [ 0, y, 0 ], [ 0, 0, z ], [ x, y, z ] ] ),

	// 12 czworościanów reszty: krawędź sześcianu + środki 2 ścian, które się na niej stykają
	res: SIGNS.flatMap( (s) =>
		SIGNS.flatMap( (t): Local[][] => [
			[ [ -1, s, t ], [ 1, s, t ], [ 0, s, 0 ], [ 0, 0, t ] ],
			[ [ s, -1, t ], [ s, 1, t ], [ s, 0, 0 ], [ 0, 0, t ] ],
			[ [ s, t, -1 ], [ s, t, 1 ], [ s, 0, 0 ], [ 0, t, 0 ] ],
		] )
	),
};

/** Objętość jednej bryły, razy λ³. Suma: 1/6 + 8·1/24 + 12·1/24 = 1. */
const VOLUME: Readonly<Record<Body, Num>> = {
	hex: [ 1, 0, 0, 0, 1 ],
	oct: [ 1, 0, 0, 0, 6 ],
	tet: [ 1, 0, 0, 0, 24 ],
	res: [ 1, 0, 0, 0, 24 ],
};

/** Ściana sześcianu: λ². */
const SQUARE: Num = [ 1, 0, 0, 0, 1 ];

/** Ćwiartka ściany sześcianu: λ²/4. */
const QUARTER: Num = [ 1, 0, 0, 0, 4 ];

/** Trójkąt równoboczny, ściana ośmiościanu: √3·λ²/8. */
const TRIANGLE: Num = [ 0, 0, 1, 0, 8 ];

/** Pola kolejnych ścian jednej bryły, razy λ². */
const FACE_AREAS: Readonly<Record<Body, readonly Num[]>> = {
	hex: [ SQUARE, SQUARE, SQUARE, SQUARE, SQUARE, SQUARE ],
	oct: [ TRIANGLE, TRIANGLE, TRIANGLE, TRIANGLE, TRIANGLE, TRIANGLE, TRIANGLE, TRIANGLE ],
	tet: [ TRIANGLE, TRIANGLE, TRIANGLE, TRIANGLE ],
	res: [ QUARTER, QUARTER, TRIANGLE, TRIANGLE ],
};

const LETTER = { 1: "λ", 2: "λ²", 3: "λ³" } as const;

/**
 * Sześcian o boku λ pocięty na 1 ośmiościan foremny,
 * 8 czworościanów foremnych i 12 przystających czworościanów reszty.
 */
export default class CubeParts {
	#lambda: Lambda;
	#center: Xyz<number> = [ 0, 0, 0 ];
	#angles: Xyz<number> = [ 0, 0, 0 ];

	/** Liczba, np. 5040, albo "λ" do obliczeń symbolicznych. */
	constructor( lambda: Lambda = "λ" ) {
		this.#lambda = lambda;
	}

	/** Liczba, np. 5040, albo "λ" do obliczeń symbolicznych. */
	setLambda( lambda: Lambda ): Value<Lambda> {
		this.#lambda = lambda;
		return printValue( lambda );
	}

	/** Położenie środka kostki. */
	setCenter( x: number, y: number, z: number ): Xyz<number> & Print {
		this.#center = [ x, y, z ];
		return printTuple( this.#center );
	}

	/**
	 * Obrót w stopniach wokół środka kostki, układ prawoskrętny.
	 * Kolejność: najpierw oś X, potem Y, potem Z. Osie stoją w miejscu.
	 */
	setRotation( ax: number, ay: number, az: number ): Xyz<number> & Print {
		this.#angles = [ ax, ay, az ];
		return printTuple( this.#angles );
	}

	/** Środek każdej bryły danego rodzaju. */
	centers( body: Body ): List<Point> {
		const centers = VERTICES[body].map( (points) => {
			const mean = ( axis: 0 | 1 | 2 ): Num => [
				points.reduce( ( sum, point ) => sum + point[axis], 0 ),
				0,
				0,
				0,
				2 * points.length,
			];

			return this.#place( [ mean( 0 ), mean( 1 ), mean( 2 ) ] );
		} );

		return printList( centers );
	}

	/** Wierzchołki każdej bryły danego rodzaju. */
	vertices( body: Body ): List<List<Point>> {
		const half = ( n: number ): Num => [ n, 0, 0, 0, 2 ];

		const bodies = VERTICES[body].map( (points) =>
			printList( points.map( ( [ x, y, z ] ) => this.#place( [ half( x ), half( y ), half( z ) ] ) ) )
		);

		// ile brył × ile wierzchołków ma każda
		return printList( bodies, `${bodies.length} × ${bodies[0].length}` );
	}

	/** Objętość jednej bryły danego rodzaju. */
	volume( body: Body ): Value<Exact> {
		return printValue( this.#measure( VOLUME[body], 3 ) );
	}

	/** Pole każdej ściany jednej bryły danego rodzaju. */
	faceAreas( body: Body ): List<Exact> {
		return printList( FACE_AREAS[body].map( (area) => this.#measure( area, 2 ) ) );
	}

	/** Obraca punkt i przesuwa go do środka kostki. Wejście w jednostkach λ. */
	#place( [ x, y, z ]: Xyz<Num> ): Point {
		const point: [ Num, Num, Num ] = [ x, y, z ];

		// oś X obraca Y→Z, oś Y obraca Z→X, oś Z obraca X→Y
		for ( const [ axis, i, j ] of [ [ 0, 1, 2 ], [ 1, 2, 0 ], [ 2, 0, 1 ] ] as const ) {
			const s = sin( this.#angles[axis] );
			const c = cos( this.#angles[axis] );
			const u = point[i];
			const v = point[j];

			point[i] = add( mul( u, c ), scale( mul( v, s ), -1 ) );
			point[j] = add( mul( u, s ), mul( v, c ) );
		}

		const placed: Xyz<Exact> = [
			this.#measure( point[0], 1, this.#center[0] ),
			this.#measure( point[1], 1, this.#center[1] ),
			this.#measure( point[2], 1, this.#center[2] ),
		];

		return printTuple( placed );
	}

	/** Liczy shift + value·λ^power: liczbowo albo symbolicznie. */
	#measure( value: Num, power: 1 | 2 | 3, shift = 0 ): Exact {
		if ( this.#lambda !== "λ" ) {
			return toExact( add( [ shift, 0, 0, 0, 1 ], scale( value, this.#lambda ** power ) ) );
		}

		const text = toExact( value, LETTER[power] );
		if ( shift === 0 ) return text;
		if ( text === 0 ) return shift;

		return `${shift} + ${text}`.replace( "+ -", "- " );
	}
}
