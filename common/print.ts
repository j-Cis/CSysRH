/** Wynik z `.print`: wypisuje się w terminalu. */
export type Print = { readonly print: void };

/** Lista z `.printCount`: wypisuje, ile czego jest. */
export type PrintCount = { readonly printCount: void };

/** Jedna wartość z `.print`. Sama wartość jest w `.value`. */
export type Value<T> = { readonly value: T } & Print;

/** Dodaje `.print` do punktu x, y, z. */
export function printTuple<T extends readonly unknown[]>( tuple: T ): T & Print {
	return Object.defineProperty( tuple, "print", { get: () => console.log( tuple ) } ) as T & Print;
}

/** Dodaje `.print` i `.printCount` do listy. Poza tym to dalej zwykła lista. */
export function printList<T extends readonly unknown[]>(
	list: T,
	count: number | string = list.length,
): T & Print & PrintCount {
	return Object.defineProperty( printTuple( list ), "printCount", {
		get: () => console.log( count ),
	} ) as T & Print & PrintCount;
}

/** Pakuje jedną wartość, żeby miała `.print`. */
export function printValue<T>( value: T ): Value<T> {
	return {
		value,
		get print() {
			return console.log( value );
		},
	};
}
