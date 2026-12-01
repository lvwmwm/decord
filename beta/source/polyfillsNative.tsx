// Module ID: 15737
// Function ID: 15738
// Name: polyfillsNative
// Dependencies: [3, 15738, 15808, 15826, 15829, 15832, 1268, 1249, 2]

// Module 15737 (polyfillsNative)
import _mod1249 from "module_1249" /* 1249 */;
import Buffer from "Buffer" /* 1268 */;
import _mod15832 from "module_15832" /* 15832 */;
import Logger from "Logger" /* 3 */;
import module_15738 from "module_15738" /* 15738 */;
import react_native from "react-native" /* 15808 */;
import getPluralRules from "getPluralRules" /* 15826 */;
import module_15829 from "module_15829" /* 15829 */;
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
  const _module5 = _mod15832;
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
