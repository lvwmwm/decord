// Module ID: 16709
// Function ID: 16710
// Name: polyfillsNative
// Dependencies: [3, 16710, 16780, 16798, 16801, 16804, 1270, 1251, 2]

// Module 16709 (polyfillsNative)
import _mod1251 from "module_1251" /* 1251 */;
import Buffer from "Buffer" /* 1270 */;
import _mod16804 from "module_16804" /* 16804 */;
import Logger from "Logger" /* 3 */;
import module_16710 from "module_16710" /* 16710 */;
import react_native from "react-native" /* 16780 */;
import getPluralRules from "getPluralRules" /* 16798 */;
import module_16801 from "module_16801" /* 16801 */;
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
  const _module5 = _mod16804;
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
