// Module ID: 15794
// Function ID: 15795
// Name: polyfillsNative
// Dependencies: [3, 15795, 15865, 15883, 15886, 15889, 1268, 1249, 2]

// Module 15794 (polyfillsNative)
import _mod1249 from "module_1249" /* 1249 */;
import Buffer from "Buffer" /* 1268 */;
import _mod15889 from "module_15889" /* 15889 */;
import Logger from "Logger" /* 3 */;
import module_15795 from "module_15795" /* 15795 */;
import react_native from "react-native" /* 15865 */;
import getPluralRules from "getPluralRules" /* 15883 */;
import module_15886 from "module_15886" /* 15886 */;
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
  const _module5 = _mod15889;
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
