// Module ID: 11743
// Function ID: 11744
// Name: includeCommonConfiguration
// Dependencies: [11744, 11745, 11740, 11746, 11747, 11748, 11749]
// Exports: includeCommonConfiguration

// Module 11743 (includeCommonConfiguration)
import _mod11740 from "module_11740" /* 11740 */;
import _mod11744 from "module_11744" /* 11744 */;
import _mod11745 from "module_11745" /* 11745 */;
import _mod11746 from "module_11746" /* 11746 */;
import _mod11747 from "module_11747" /* 11747 */;
import _mod11748 from "module_11748" /* 11748 */;
import _mod11749 from "module_11749" /* 11749 */;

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
const module_11744 = fn(_mod11744);
const module_11745 = fn(_mod11745);
const module_11740 = fn(_mod11740);
const module_11746 = fn(_mod11746);
const module_11747 = fn(_mod11747);
const module_11748 = fn(_mod11748);
const module_11749 = fn(_mod11749);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11748.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11749.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11745.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11740.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11744.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11740.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11746.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11747.default(flag);
  push4(_default7);
  return parsers;
}
