import type { Point } from "../data/demo.ts";
import { clamp } from "./demo.ts";

const UNIT = 44;
export type Point3 = [number, number, number];

export function project(x: number, y: number, z = 0): Point {
	return [450 + (x - y) * Math.cos(Math.PI / 6) * UNIT, 105 + (x + y) * .5 * UNIT - z * UNIT];
}

export function pointString(points: Point3[]): string {
	return points.map((point) => project(...point).map((value) => value.toFixed(2)).join(",")).join(" ");
}

export function pointOnPath(points: Point[], fraction: number): Point {
	const lengths = points.slice(1).map((point, index) => Math.hypot(point[0] - points[index][0], point[1] - points[index][1]));
	const distance = clamp(fraction, 0, 1) * lengths.reduce((sum, length) => sum + length, 0);
	let remaining = distance;
	for (let index = 0; index < lengths.length; index += 1) {
		const length = lengths[index];
		if (remaining <= length && length > 0) {
			const [start, end] = [points[index], points[index + 1]];
			return [start[0] + (end[0] - start[0]) * remaining / length, start[1] + (end[1] - start[1]) * remaining / length];
		}
		remaining -= length;
	}
	return points.at(-1) ?? [0, 0];
}

/* place 가 돌려준 값이 넘긴 값과 2% 안으로 같아지거나 rounds 번을 채울 때까지 되풀이하고, 마지막으로 place 에 넘긴 값을 돌려준다. */
export function settleRatio(initial: number, place: (ratio: number) => number, rounds = 4): number {
	let ratio = initial;
	for (let round = 0; round < rounds; round += 1) {
		const next = place(ratio);
		if (Math.abs(next - ratio) < ratio * .02 || round === rounds - 1) break;
		ratio = next;
	}
	return ratio;
}

export function easing(value: number): number {
	const x = clamp(value, 0, 1);
	let t = x;
	for (let count = 0; count < 6; count += 1) {
		const inverse = 1 - t;
		const current = 3 * inverse * inverse * t * .76 + 3 * inverse * t * t * .24 + t * t * t;
		const derivative = 3 * inverse * inverse * .76 + 6 * inverse * t * (.24 - .76) + 3 * t * t * (1 - .24);
		if (Math.abs(derivative) < .00001) break;
		t = clamp(t - (current - x) / derivative, 0, 1);
	}
	return 3 * (1 - t) * t * t + t * t * t;
}
