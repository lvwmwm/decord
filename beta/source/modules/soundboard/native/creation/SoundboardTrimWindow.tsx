// Module ID: 20112
// Function ID: 20113
// Name: SoundboardTrimWindow
// Dependencies: [2]
// Exports: getTrimInMs, getTrimWindowLimits, moveTrimWindow, resizeTrimWindowEnd, resizeTrimWindowStart

// Module 20112 (SoundboardTrimWindow)
import size from "module_2" /* 2 */;

let tmp2;
let tmp3;
let tmp4;
let tmp5;
let tmp6;
const items = [{ code: "(function getTrimWindowLimits_SoundboardTrimWindowTsx1(durationMs,maxLengthMs){let[MIN_TRIM_WINDOW_RATIO]=this.__closure;const maxLength=durationMs>0?Math.min(1,maxLengthMs/durationMs):1;return{minLength:Math.min(MIN_TRIM_WINDOW_RATIO,maxLength),maxLength:maxLength};})" }, 0.05];
let c0;
[tmp2, tmp3] = items;
function getTrimWindowLimits(arg0, arg1) {
  let num = 1;
  if (arg0 > 0) {
    const _Math = Math;
    num = Math.min(1, arg1 / arg0);
  }
  const obj = { minLength: Math.min(c0, num), maxLength: num };
  return obj;
}
const items1 = [tmp3];
getTrimWindowLimits.__closure = items1;
getTrimWindowLimits.__workletHash = 5955199441369;
getTrimWindowLimits.__initData = tmp2;
const items2 = [{ code: "(function moveTrimWindow_SoundboardTrimWindowTsx2(window,delta){const length=window.end-window.start;const start=Math.min(Math.max(window.start+delta,0),1-length);return{start:start,end:start+length};})" }];
[tmp4] = items2;
function moveTrimWindow(end, arg1) {
  const diff = end.end - end.start;
  const bound = Math.min(Math.max(end.start + arg1, 0), 1 - diff);
  return { start: bound, end: bound + diff };
}
moveTrimWindow.__workletHash = 8377132490659;
moveTrimWindow.__initData = tmp4;
const items3 = [{ code: "(function resizeTrimWindowStart_SoundboardTrimWindowTsx3(window,nextStart,limits){const lowest=Math.max(0,window.end-limits.maxLength);const highest=window.end-limits.minLength;return{start:Math.min(Math.max(nextStart,lowest),highest),end:window.end};})" }];
[tmp5] = items3;
function resizeTrimWindowStart(end, arg1, limits) {
  let diff;
  const obj = { start: Math.min(Math.max(arg1, Math.max(0, end.end - limits.maxLength)), diff), end: end.end };
  diff = end.end - limits.minLength;
  return obj;
}
resizeTrimWindowStart.__workletHash = 7547022049183;
resizeTrimWindowStart.__initData = tmp5;
const items4 = [{ code: "(function resizeTrimWindowEnd_SoundboardTrimWindowTsx4(window,nextEnd,limits){const lowest=window.start+limits.minLength;const highest=Math.min(1,window.start+limits.maxLength);return{start:window.start,end:Math.max(Math.min(nextEnd,highest),lowest)};})" }];
[tmp6] = items4;
function resizeTrimWindowEnd(start, arg1, limits) {
  const sum = start.start + limits.minLength;
  const obj = { start: start.start, end: Math.max(Math.min(arg1, Math.min(1, start.start + limits.maxLength)), sum) };
  return obj;
}
resizeTrimWindowEnd.__workletHash = 16797503802983;
resizeTrimWindowEnd.__initData = tmp6;
const result = size.fileFinishedImporting("modules/soundboard/native/creation/SoundboardTrimWindow.tsx");

export { getTrimWindowLimits };
export { moveTrimWindow };
export { resizeTrimWindowStart };
export { resizeTrimWindowEnd };
export function getTrimInMs(memo1, result1, result12) {
  let bound1;
  let min;
  if (result1 >= 1) {
    const _Math = Math;
    const rounded = Math.floor(result1);
    const _Math2 = Math;
    const _Math3 = Math;
    const _Math4 = Math;
    const bound = Math.min(Math.max(Math.round(memo1.start * result1), 0), rounded - 1);
    const _Math5 = Math;
    const _Math6 = Math;
    const _Math7 = Math;
    const obj = { startMs: bound, endMs: min(bound1, rounded, bound + Math.floor(result1)) };
    min = Math.min;
    const _Math8 = Math;
    bound1 = Math.max(Math.round(memo1.end * result1), bound + 1);
    return obj;
  }
  return null;
}
