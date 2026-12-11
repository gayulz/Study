import type { Section } from "../data/sections.ts";

export function currentSectionIndex(sectionTops: number[], maxScroll: number, scrollY: number): number {
	if (sectionTops.length === 0) return -1;
	if (maxScroll > 0 && scrollY >= maxScroll - 1) return sectionTops.length - 1;
	let current = 0;
	sectionTops.forEach((top, index) => { if (scrollY + 1 >= top) current = index; });
	return current;
}

export function menuFillLength(sections: Section[], currentIndex: number): number {
	return sections.slice(0, currentIndex + 1).reduce((sum, section) => sum + section.token.length + 2, 0);
}
