// Module ID: 11314
// Function ID: 11315
// Name: includeCommonConfiguration
// Dependencies: [11315, 11316, 11311, 11317, 11318, 11319, 11320]
// Exports: includeCommonConfiguration

// Module 11314 (includeCommonConfiguration)
import _mod11311 from "module_11311" /* 11311 */;
import _mod11315 from "module_11315" /* 11315 */;
import _mod11316 from "module_11316" /* 11316 */;
import _mod11317 from "module_11317" /* 11317 */;
import _mod11318 from "module_11318" /* 11318 */;
import _mod11319 from "module_11319" /* 11319 */;
import _mod11320 from "module_11320" /* 11320 */;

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
const module_11315 = fn(_mod11315);
const module_11316 = fn(_mod11316);
const module_11311 = fn(_mod11311);
const module_11317 = fn(_mod11317);
const module_11318 = fn(_mod11318);
const module_11319 = fn(_mod11319);
const module_11320 = fn(_mod11320);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11319.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11320.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11316.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11311.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11315.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11311.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11317.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11318.default(flag);
  push4(_default7);
  return parsers;
}
