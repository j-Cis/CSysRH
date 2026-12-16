/** Zapis dla człowieka: liczba albo tekst, np. 2520, "-1/3", "√2/4", "λ/2". */
export type Exact = number | string;

/** Liczba ( one + r2·√2 + r3·√3 + r6·√6 ) / den. */
export type Num = readonly [ one: number, r2: number, r3: number, r6: number, den: number ];

/** Sinusy kątów 0°, 15°, 30°, 45°, 60°, 75°, 90°. */
const SIN: readonly Num[] = [
	[ 0, 0, 0, 0, 1 ],
	[ 0, -1, 0, 1, 4 ],
	[ 1, 0, 0, 0, 2 ],
	[ 0, 1, 0, 0, 2 ],
	[ 0, 0, 1, 0, 2 ],
	[ 0, 1, 0, 1, 4 ],
	[ 1, 0, 0, 0, 1 ],
];

function gcd( a: number, b: number ): number {
	return b === 0 ? Math.abs( a ) : gcd( b, a % b );
}

function toNumber( [ a, b, c, d, den ]: Num ): number {
	return ( a + b * Math.sqrt( 2 ) + c * Math.sqrt( 3 ) + d * Math.sqrt( 6 ) ) / den;
}

/** Skraca ułamek. Gdy nie da się liczyć dokładnie, zostaje zwykła liczba dziesiętna. */
function simplify( q: Num ): Num {
	if ( !q.every( Number.isSafeInteger ) ) return [ toNumber( q ), 0, 0, 0, 1 ];

	const [ a, b, c, d, den ] = q;
	const g = [ a, b, c, d ].reduce( ( x, y ) => gcd( x, y ), den );

	// "+ 0" zamienia -0 na 0
	return [ a / g + 0, b / g + 0, c / g + 0, d / g + 0, den / g ];
}

export function add( [ a, b, c, d, m ]: Num, [ e, f, g, h, n ]: Num ): Num {
	return simplify( [ a * n + e * m, b * n + f * m, c * n + g * m, d * n + h * m, m * n ] );
}

export function mul( [ a, b, c, d, m ]: Num, [ e, f, g, h, n ]: Num ): Num {
	return simplify( [
		a * e + 2 * b * f + 3 * c * g + 6 * d * h,
		a * f + b * e + 3 * c * h + 3 * d * g,
		a * g + c * e + 2 * b * h + 2 * d * f,
		a * h + d * e + b * g + c * f,
		m * n,
	] );
}

export function scale( q: Num, n: number ): Num {
	return mul( q, [ n, 0, 0, 0, 1 ] );
}

/** Sinus kąta w stopniach. Dokładny dla wielokrotności 15°. */
export function sin( deg: number ): Num {
	const turn = ( deg % 360 + 360 ) % 360;
	if ( turn >= 180 ) return scale( sin( turn - 180 ), -1 );

	const acute = turn > 90 ? 180 - turn : turn;
	return SIN[acute / 15] ?? [ Math.sin( acute * Math.PI / 180 ), 0, 0, 0, 1 ];
}

/** Cosinus kąta w stopniach. Dokładny dla wielokrotności 15°. */
export function cos( deg: number ): Num {
	return sin( deg + 90 );
}

/** Zapis liczby q, albo iloczynu q·letter, np. "√3·λ²/8". */
export function toExact( q: Num, letter = "" ): Exact {
	const [ a, b, c, d, den ] = simplify( q );
	const roots = ( [ [ b, "√2" ], [ c, "√3" ], [ d, "√6" ] ] as const ).filter( ( [ n ] ) => n !== 0 );
	const over = den === 1 ? "" : `/${den}`;

	const times = ( n: number, unit: string ) => n === 1 ? unit : n === -1 ? `-${unit}` : `${n}${unit}`;

	if ( roots.length === 0 ) {
		if ( a === 0 ) return 0;
		if ( letter !== "" ) return times( a, letter ) + over;
		return den === 1 ? a : `${a}${over}`;
	}

	const terms = roots.map( ( [ n, root ] ) => times( n, root ) );
	if ( a !== 0 ) terms.unshift( `${a}` );

	const sum = terms.join( " + " ).replaceAll( "+ -", "- " );
	const tail = ( letter === "" ? "" : `·${letter}` ) + over;

	return terms.length > 1 && tail !== "" ? `(${sum})${tail}` : `${sum}${tail}`;
}
