// Module ID: 16007
// Function ID: 16008
// Name: polyfillsNative
// Dependencies: [3, 16008, 16078, 16096, 16099, 16102, 1269, 1250, 2]

// Module 16007 (polyfillsNative)
import _mod1250 from "module_1250" /* 1250 */;
import Buffer from "Buffer" /* 1269 */;
import _mod16102 from "module_16102" /* 16102 */;
import Logger from "Logger" /* 3 */;
import module_16008 from "module_16008" /* 16008 */;
import react_native from "react-native" /* 16078 */;
import getPluralRules from "getPluralRules" /* 16096 */;
import module_16099 from "module_16099" /* 16099 */;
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
  const _module5 = _mod16102;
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
  const _module6 = _mod1250;
}
const result = size.fileFinishedImporting("polyfillsNative.tsx");
