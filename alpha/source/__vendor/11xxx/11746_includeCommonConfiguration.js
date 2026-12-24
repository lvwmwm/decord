// Module ID: 11746
// Function ID: 11747
// Name: includeCommonConfiguration
// Dependencies: [11747, 11748, 11743, 11749, 11750, 11751, 11752]
// Exports: includeCommonConfiguration

// Module 11746 (includeCommonConfiguration)
import _mod11743 from "module_11743" /* 11743 */;
import _mod11747 from "module_11747" /* 11747 */;
import _mod11748 from "module_11748" /* 11748 */;
import _mod11749 from "module_11749" /* 11749 */;
import _mod11750 from "module_11750" /* 11750 */;
import _mod11751 from "module_11751" /* 11751 */;
import _mod11752 from "module_11752" /* 11752 */;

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
const module_11747 = fn(_mod11747);
const module_11748 = fn(_mod11748);
const module_11743 = fn(_mod11743);
const module_11749 = fn(_mod11749);
const module_11750 = fn(_mod11750);
const module_11751 = fn(_mod11751);
const module_11752 = fn(_mod11752);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11751.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11752.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11748.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11743.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11747.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11743.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11749.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11750.default(flag);
  push4(_default7);
  return parsers;
}
