// Module ID: 11939
// Function ID: 11940
// Name: includeCommonConfiguration
// Dependencies: [11940, 11941, 11936, 11942, 11943, 11944, 11945]
// Exports: includeCommonConfiguration

// Module 11939 (includeCommonConfiguration)
import _mod11936 from "module_11936" /* 11936 */;
import _mod11940 from "module_11940" /* 11940 */;
import _mod11941 from "module_11941" /* 11941 */;
import _mod11942 from "module_11942" /* 11942 */;
import _mod11943 from "module_11943" /* 11943 */;
import _mod11944 from "module_11944" /* 11944 */;
import _mod11945 from "module_11945" /* 11945 */;

const fn = this && this.__importDefault || ((__esModule) => {
  let tmp2;
  const tmp = __esModule;
  if (!tmp) {
    tmp2 = { default: __esModule };
    const obj = { default: __esModule };
  } else {
    tmp2 = __esModule;
  }
  return tmp2;
});
const module_11940 = fn(_mod11940);
const module_11941 = fn(_mod11941);
const module_11936 = fn(_mod11936);
const module_11942 = fn(_mod11942);
const module_11943 = fn(_mod11943);
const module_11944 = fn(_mod11944);
const module_11945 = fn(_mod11945);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11944.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11945.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11941.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11936.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11940.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11936.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11942.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11943.default(flag);
  push4(_default7);
  return parsers;
}
