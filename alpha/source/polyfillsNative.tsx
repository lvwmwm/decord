// Module ID: 16396
// Function ID: 16397
// Name: polyfillsNative
// Dependencies: [3, 16397, 16467, 16485, 16488, 16491, 1270, 1251, 2]

// Module 16396 (polyfillsNative)
import _mod1251 from "module_1251" /* 1251 */;
import Buffer from "Buffer" /* 1270 */;
import _mod16491 from "module_16491" /* 16491 */;
import Logger from "Logger" /* 3 */;
import module_16397 from "module_16397" /* 16397 */;
import react_native from "react-native" /* 16467 */;
import getPluralRules from "getPluralRules" /* 16485 */;
import module_16488 from "module_16488" /* 16488 */;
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
  const _module5 = _mod16491;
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
  const _module6 = _mod1251;
}
const result = size.fileFinishedImporting("polyfillsNative.tsx");
