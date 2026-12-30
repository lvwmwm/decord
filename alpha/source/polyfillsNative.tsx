// Module ID: 16842
// Function ID: 16843
// Name: polyfillsNative
// Dependencies: [3, 16843, 16913, 16931, 16934, 16937, 1270, 1251, 2]

// Module 16842 (polyfillsNative)
import _mod1251 from "module_1251" /* 1251 */;
import Buffer from "Buffer" /* 1270 */;
import _mod16937 from "module_16937" /* 16937 */;
import Logger from "Logger" /* 3 */;
import module_16843 from "module_16843" /* 16843 */;
import react_native from "react-native" /* 16913 */;
import getPluralRules from "getPluralRules" /* 16931 */;
import module_16934 from "module_16934" /* 16934 */;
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
  const _module5 = _mod16937;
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
