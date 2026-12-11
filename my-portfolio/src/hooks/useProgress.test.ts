import { mock, test } from "node:test";
import assert from "node:assert/strict";
import { SNAP_RESTORE_MS, scrollPage } from "./useProgress.ts";

test("손가락 기기에서 코드로 옮길 때는 스크롤이 멈출 때까지 스냅을 껐다가 다시 켠다", () => {
	mock.timers.enable({ apis: ["setTimeout"] });
	const style = { scrollSnapType: "" };
	const listeners = new Set<() => void>();
	const scrolls: unknown[] = [];
	let coarse = true;
	Object.assign(globalThis, {
		matchMedia: () => ({ matches: coarse }),
		document: { documentElement: { style } },
		window: {
			addEventListener: (_type: string, listener: () => void) => listeners.add(listener),
			removeEventListener: (_type: string, listener: () => void) => listeners.delete(listener),
			scrollTo: (options: unknown) => scrolls.push(options),
		},
	});
	scrollPage(500, "smooth");
	assert.deepEqual(scrolls, [{ top: 500, behavior: "smooth" }]);
	assert.equal(style.scrollSnapType, "none");
	mock.timers.tick(SNAP_RESTORE_MS - 1);
	listeners.forEach((listener) => listener());
	mock.timers.tick(SNAP_RESTORE_MS - 1);
	assert.equal(style.scrollSnapType, "none", "스크롤이 이어지는 동안은 끈 채로 둔다");
	mock.timers.tick(1);
	assert.equal(style.scrollSnapType, "");
	assert.equal(listeners.size, 0);
	coarse = false;
	scrollPage(0, "instant");
	assert.equal(style.scrollSnapType, "", "마우스 기기는 스냅을 건드리지 않는다");
	assert.equal(listeners.size, 0);
	mock.timers.reset();
});
