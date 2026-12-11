import { clamp } from "./demo.ts";

/* 가로 틈은 이만큼 열리면, 섹션 사이는 이만큼 넘어가면 나머지를 저절로 넘긴다. */
export const CINEMA_SNAP = .2;
export const SECTION_SNAP = .3;
/* 저절로 넘기는 데 걸리는 시간. */
export const GLIDE_MS = 650;

/* 자석 구간. start 는 위 자리, end 는 아래 자리, threshold 는 넘어가는 비율이다. */
export interface MagnetZone { start: number; end: number; threshold: number }

/* 지금 위치가 구간 안에 있고, 내려가는 중에 비율만큼 지났으면 end, 올라가는 중에 비율만큼 되돌아왔으면 start 를 돌려준다. 그 밖에는 null 이다. */
export function magnetTarget(zones: MagnetZone[], y: number, direction: number): number | null {
	const zone = zones.find((item) => y > item.start && y < item.end);
	if (!zone) return null;
	const progress = (y - zone.start) / (zone.end - zone.start);
	if (direction > 0 && progress >= zone.threshold) return zone.end;
	if (direction < 0 && progress <= 1 - zone.threshold) return zone.start;
	return null;
}

/* 섹션 사이의 구간. 다음 섹션 윗변이 화면 아래로 들어와 상단 막대 아래에 닿을 때까지다(길이 span). 섹션이 그보다 짧으면 앞 섹션 자리부터다. */
export function sectionZones(points: number[], span: number, threshold: number): MagnetZone[] {
	return points.slice(1).map((end, index) => ({ start: Math.max(points[index], end - span), end, threshold }));
}

/* 저절로 넘길 때 elapsed 시점의 위치. GLIDE_MS 동안 끝이 느려지는 곡선으로 움직인다. */
export function glideAt(from: number, to: number, elapsed: number): number {
	const progress = clamp(elapsed / GLIDE_MS, 0, 1);
	return from + (to - from) * (1 - (1 - progress) ** 3);
}
