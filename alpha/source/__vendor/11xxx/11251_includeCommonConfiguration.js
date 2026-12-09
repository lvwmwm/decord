// Module ID: 11251
// Function ID: 11252
// Name: includeCommonConfiguration
// Dependencies: [11252, 11253, 11248, 11254, 11255, 11256, 11257]
// Exports: includeCommonConfiguration

// Module 11251 (includeCommonConfiguration)
import _mod11248 from "module_11248" /* 11248 */;
import _mod11252 from "module_11252" /* 11252 */;
import _mod11253 from "module_11253" /* 11253 */;
import _mod11254 from "module_11254" /* 11254 */;
import _mod11255 from "module_11255" /* 11255 */;
import _mod11256 from "module_11256" /* 11256 */;
import _mod11257 from "module_11257" /* 11257 */;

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
const module_11252 = fn(_mod11252);
const module_11253 = fn(_mod11253);
const module_11248 = fn(_mod11248);
const module_11254 = fn(_mod11254);
const module_11255 = fn(_mod11255);
const module_11256 = fn(_mod11256);
const module_11257 = fn(_mod11257);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11256.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11257.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11253.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11248.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11252.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11248.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11254.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11255.default(flag);
  push4(_default7);
  return parsers;
}
