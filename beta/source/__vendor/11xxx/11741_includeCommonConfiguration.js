// Module ID: 11741
// Function ID: 11742
// Name: includeCommonConfiguration
// Dependencies: [11742, 11743, 11738, 11744, 11745, 11746, 11747]
// Exports: includeCommonConfiguration

// Module 11741 (includeCommonConfiguration)
import _mod11738 from "module_11738" /* 11738 */;
import _mod11742 from "module_11742" /* 11742 */;
import _mod11743 from "module_11743" /* 11743 */;
import _mod11744 from "module_11744" /* 11744 */;
import _mod11745 from "module_11745" /* 11745 */;
import _mod11746 from "module_11746" /* 11746 */;
import _mod11747 from "module_11747" /* 11747 */;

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
const module_11742 = fn(_mod11742);
const module_11743 = fn(_mod11743);
const module_11738 = fn(_mod11738);
const module_11744 = fn(_mod11744);
const module_11745 = fn(_mod11745);
const module_11746 = fn(_mod11746);
const module_11747 = fn(_mod11747);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11746.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11747.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11743.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11738.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11742.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11738.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11744.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11745.default(flag);
  push4(_default7);
  return parsers;
}
