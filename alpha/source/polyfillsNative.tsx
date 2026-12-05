// Module ID: 16078
// Function ID: 16079
// Name: polyfillsNative
// Dependencies: [3, 16079, 16149, 16167, 16170, 16173, 1269, 1250, 2]

// Module 16078 (polyfillsNative)
import _mod1250 from "module_1250" /* 1250 */;
import Buffer from "Buffer" /* 1269 */;
import _mod16173 from "module_16173" /* 16173 */;
import Logger from "Logger" /* 3 */;
import module_16079 from "module_16079" /* 16079 */;
import react_native from "react-native" /* 16149 */;
import getPluralRules from "getPluralRules" /* 16167 */;
import module_16170 from "module_16170" /* 16170 */;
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
  const _module5 = _mod16173;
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
