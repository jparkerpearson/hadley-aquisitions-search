// Exercise playback policies without downloading media or sending live requests.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";

const script = await readFile(new URL("../assets/site.js", import.meta.url), "utf8");
const videoScript = script.slice(script.indexOf('const backgroundVideo ='));

function setup({ reduced = false, blocked = false } = {}) {
  const video = new EventTarget();
  const toggle = new EventTarget();
  const preference = new EventTarget();
  preference.matches = reduced;
  toggle.dataset = {};
  toggle.setAttribute = (name, value) => { toggle[name] = value; };
  video.dataset = { videoSrc: "/media/mountain-hero.mp4", webmSrc: "/media/mountain-hero.webm" };
  video.paused = true;
  video.calls = 0;
  video.load = () => {};
  video.removeAttribute = (name) => { delete video[name]; };
  video.canPlayType = () => "probably";
  video.closest = () => ({ classList: { add() {}, remove() {} } });
  video.pause = () => { video.paused = true; };
  video.play = () => {
    video.calls++;
    if (blocked) return Promise.reject(Object.assign(new Error("Blocked"), { name: "NotAllowedError" }));
    video.paused = false;
    return Promise.resolve();
  };
  const status = {};
  const document = new EventTarget();
  document.hidden = false;
  document.querySelector = (selector) => ({
    ".hero-video": video,
    "[data-video-toggle]": toggle,
    "[data-video-status]": status,
  })[selector];
  class IntersectionObserver {
    constructor(callback) { this.callback = callback; }
    observe() { this.callback([{ isIntersecting: true }]); }
  }
  runInNewContext(videoScript, {
    document, navigator: {}, console, IntersectionObserver,
    window: {
      matchMedia: () => preference, IntersectionObserver,
      HadleyBackend: { url: (path) => path },
    },
  });
  return {
    video, toggle, preference, status, document,
    allowPlayback() { blocked = false; },
  };
}

const flush = () => new Promise((resolve) => setImmediate(resolve));
const blocked = setup({ blocked: true });
await flush();
assert.equal(blocked.video.muted, true);
assert.equal(blocked.video.defaultMuted, true);
assert.equal(blocked.toggle.hidden, false, "blocked autoplay leaves a Play button");
assert.equal(blocked.toggle["aria-label"], "Play background video");
blocked.video.dispatchEvent(new Event("canplay"));
assert.equal(blocked.video.calls, 1, "canplay does not repeatedly retry blocked autoplay");
blocked.allowPlayback();
blocked.toggle.dispatchEvent(new Event("click"));
await flush();
assert.equal(blocked.video.paused, false, "explicit Play recovers blocked autoplay");
blocked.toggle.dispatchEvent(new Event("click"));
assert.equal(blocked.video.paused, true, "Pause still works");

const reduced = setup({ reduced: true });
assert.equal(reduced.video.calls, 0, "reduced motion never autoplays");
assert.equal(reduced.video.src, undefined, "reduced motion avoids the video download");
assert.equal(reduced.toggle.hidden, false, "reduced motion still allows explicit Play");
reduced.toggle.dispatchEvent(new Event("click"));
assert.equal(reduced.video.paused, false, "explicit Play overrides initial motion preference");
reduced.preference.dispatchEvent(new Event("change"));
assert.equal(reduced.video.paused, true, "new preference changes pause video again");
assert.equal(reduced.video.src, undefined);

const normal = setup();
assert.equal(normal.video.paused, false, "normal muted autoplay is preserved");
normal.video.dispatchEvent(new Event("error"));
assert.equal(normal.video.src, normal.video.dataset.webmSrc, "MP4 failure switches to WebM");
normal.document.hidden = true;
normal.document.dispatchEvent(new Event("visibilitychange"));
assert.equal(normal.video.paused, true, "hidden pages pause playback");
console.log("PASS video autoplay recovery, explicit reduced-motion playback, codec fallback, and pause");
