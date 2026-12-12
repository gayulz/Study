import { mock, test } from "node:test";
import assert from "node:assert/strict";
import { SNAP_RESTORE_MS, scrollPage, scrollToSection, sectionTop } from "./useProgress.ts";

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

test("이동할 섹션은 실제 상단 메뉴 높이만큼 띄우고 첫 화면은 맨 위로 이동한다", () => {
	const bar = { offsetHeight: 80 };
	Object.assign(globalThis, {
		window: { scrollY: 600 },
		document: { querySelector: () => bar, getElementById: () => ({ getBoundingClientRect: () => ({ top: 175 }) }) },
	});
	assert.equal(sectionTop("projects", "intro"), 695);
	bar.offsetHeight = 66;
	assert.equal(sectionTop("records", "detail-intro"), 709);
	assert.equal(sectionTop("intro", "intro"), 0);
});

test("키보드로 섹션을 선택하면 제목부터 읽고 마우스로 선택하면 초점을 유지한다", () => {
	let keyboard = true;
	const focus: unknown[] = [];
	const heading = { tabIndex: 0, focus: (options: unknown) => focus.push(options) };
	const target = { querySelector: () => heading, getBoundingClientRect: () => ({ top: 450 }) };
	Object.assign(globalThis, {
		matchMedia: () => ({ matches: false }),
		window: { scrollY: 0, scrollTo: () => {} },
		document: {
			activeElement: { matches: () => keyboard },
			getElementById: () => target,
			querySelector: () => ({ offsetHeight: 80 }),
		},
	});
	scrollToSection("projects", "intro", true);
	assert.equal(heading.tabIndex, -1);
	keyboard = false;
	scrollToSection("projects", "intro", false);
	assert.deepEqual(focus, [{ preventScroll: true }]);
});
