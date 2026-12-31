// Module ID: 16863
// Function ID: 16864
// Name: polyfillsNative
// Dependencies: [3, 16864, 16934, 16952, 16955, 16958, 1270, 1251, 2]

// Module 16863 (polyfillsNative)
import _mod1251 from "module_1251" /* 1251 */;
import Buffer from "Buffer" /* 1270 */;
import _mod16958 from "module_16958" /* 16958 */;
import Logger from "Logger" /* 3 */;
import module_16864 from "module_16864" /* 16864 */;
import react_native from "react-native" /* 16934 */;
import getPluralRules from "getPluralRules" /* 16952 */;
import module_16955 from "module_16955" /* 16955 */;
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
  const _module5 = _mod16958;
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
