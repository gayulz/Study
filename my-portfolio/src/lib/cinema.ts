import { clamp } from "./demo.ts";

/* 진행률 가운데 선이 좌우로 길어지는 앞부분의 비율. 나머지 동안 위아래로 열린다. */
export const SLIT_LINE = .22;

/* 가로 틈의 모양. 반폭은 화면 폭 대비 0 ~ 0.5, 반높이는 1px ~ 화면 높이의 절반이다. */
export function slitGeometry(progress: number, viewportHeight: number) {
	const p = clamp(progress, 0, 1);
	const grow = clamp(p / SLIT_LINE, 0, 1);
	const open = clamp((p - SLIT_LINE) / (1 - SLIT_LINE), 0, 1);
	const widen = 1 - (1 - grow) ** 3;
	const rise = open < .5 ? 4 * open ** 3 : 1 - (-2 * open + 2) ** 3 / 2;
	return { halfWidth: widen / 2, halfHeight: Math.max(1, rise * viewportHeight / 2) };
}

/* 화면이 목표 진행률을 따라가는 한 걸음. 시간 상수 90ms 로 다가가 바퀴 한 칸의 끊김을 부드럽게 하고, 아주 가까우면 목표에 붙인다. */
export function followTarget(shown: number, target: number, dt: number): number {
	const next = shown + (target - shown) * (1 - Math.exp(-dt / 90));
	return Math.abs(target - next) < .002 ? target : next;
}
