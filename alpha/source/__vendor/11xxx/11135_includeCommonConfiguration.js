// Module ID: 11135
// Function ID: 11136
// Name: includeCommonConfiguration
// Dependencies: [11136, 11137, 11132, 11138, 11139, 11140, 11141]
// Exports: includeCommonConfiguration

// Module 11135 (includeCommonConfiguration)
import _mod11132 from "module_11132" /* 11132 */;
import _mod11136 from "module_11136" /* 11136 */;
import _mod11137 from "module_11137" /* 11137 */;
import _mod11138 from "module_11138" /* 11138 */;
import _mod11139 from "module_11139" /* 11139 */;
import _mod11140 from "module_11140" /* 11140 */;
import _mod11141 from "module_11141" /* 11141 */;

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
const module_11136 = fn(_mod11136);
const module_11137 = fn(_mod11137);
const module_11132 = fn(_mod11132);
const module_11138 = fn(_mod11138);
const module_11139 = fn(_mod11139);
const module_11140 = fn(_mod11140);
const module_11141 = fn(_mod11141);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11140.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11141.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11137.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11132.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11136.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11132.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11138.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11139.default(flag);
  push4(_default7);
  return parsers;
}
