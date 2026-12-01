// Module ID: 15736
// Function ID: 15737
// Name: polyfillsNative
// Dependencies: [3, 15737, 15807, 15825, 15828, 15831, 1268, 1249, 2]

// Module 15736 (polyfillsNative)
import _mod1249 from "module_1249" /* 1249 */;
import Buffer from "Buffer" /* 1268 */;
import _mod15831 from "module_15831" /* 15831 */;
import Logger from "Logger" /* 3 */;
import module_15737 from "module_15737" /* 15737 */;
import react_native from "react-native" /* 15807 */;
import getPluralRules from "getPluralRules" /* 15825 */;
import module_15828 from "module_15828" /* 15828 */;
import size from "module_2" /* 2 */;

if (typeof process === "undefined") {
  const _window3 = window;
  window.process = {};
}
window.process.nextTick = setImmediate;
if (null == global.location) {
  global.location = { protocol: "https:", host: "discord.com" };
}
if (!global.self) {
  global.self = global;
}
if (null == window.crypto) {
  const _module5 = _mod15831;
  const _window = window;
  window.crypto = global.crypto;
}
if (null == global.Buffer) {
  global.Buffer = Buffer.Buffer;
}
if (null == global.__reanimatedWorkletInit) {
  global.__reanimatedWorkletInit = () => {

  };
}
const fn = function() {
  return Array.from(this);
};
Map.prototype.toJSON = fn;
Set.prototype.toJSON = fn;
let tmp7 = null != window.TextEncoder;
if (tmp7) {
  const _window2 = window;
  tmp7 = null != window.TextDecoder;
}
if (!tmp7) {
  const _module6 = _mod1249;
}
const result = size.fileFinishedImporting("polyfillsNative.tsx");
