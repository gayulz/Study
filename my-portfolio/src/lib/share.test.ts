import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { canShareProfile, profile } from "./share.ts";

test("공유할 주소는 검색용 대표 주소와 메신저 미리보기 주소에 맞춘다", () => {
	const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
	assert.equal(profile.url, "https://gayul.vercel.app/");
	assert.equal(profile.url, html.match(/rel="canonical" href="([^"]+)"/)?.[1]);
	assert.equal(profile.url, html.match(/property="og:url" content="([^"]+)"/)?.[1]);
	assert.equal(profile.title, html.match(/property="og:title" content="([^"]+)"/)?.[1]);
});

test("기기가 프로필을 공유할 수 있을 때만 앱 공유를 제공한다", () => {
	const share = async () => {};
	assert.equal(canShareProfile({}), false);
	assert.equal(canShareProfile({ share }), true);
	assert.equal(canShareProfile({ share, canShare: (data) => data === profile }), true);
	assert.equal(canShareProfile({ share, canShare: () => false }), false);
});
