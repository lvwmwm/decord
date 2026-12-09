// Module ID: 11224
// Function ID: 11225
// Name: includeCommonConfiguration
// Dependencies: [11225, 11226, 11221, 11227, 11228, 11229, 11230]
// Exports: includeCommonConfiguration

// Module 11224 (includeCommonConfiguration)
import _mod11221 from "module_11221" /* 11221 */;
import _mod11225 from "module_11225" /* 11225 */;
import _mod11226 from "module_11226" /* 11226 */;
import _mod11227 from "module_11227" /* 11227 */;
import _mod11228 from "module_11228" /* 11228 */;
import _mod11229 from "module_11229" /* 11229 */;
import _mod11230 from "module_11230" /* 11230 */;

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
const module_11225 = fn(_mod11225);
const module_11226 = fn(_mod11226);
const module_11221 = fn(_mod11221);
const module_11227 = fn(_mod11227);
const module_11228 = fn(_mod11228);
const module_11229 = fn(_mod11229);
const module_11230 = fn(_mod11230);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11229.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11230.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11226.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11221.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11225.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11221.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11227.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11228.default(flag);
  push4(_default7);
  return parsers;
}
