import { expect, test } from "bun:test";
import { openInBrowser } from "./launcher";

test("the browser is opened by the program found for each system", () => {
	const started: string[][] = [];
	const spawn = (argv: string[]) => started.push(argv);
	const find = (name: string) => `/found/${name}`;
	for (const platform of ["win32", "darwin", "linux"] as const) {
		openInBrowser("http://localhost:1", platform, find, spawn);
	}
	expect(started).toEqual([
		["/found/explorer", "http://localhost:1"],
		["/found/open", "http://localhost:1"],
		["/found/xdg-open", "http://localhost:1"],
	]);
	openInBrowser("http://localhost:1", "win32", () => null, spawn);
	expect(started).toHaveLength(3);
});
