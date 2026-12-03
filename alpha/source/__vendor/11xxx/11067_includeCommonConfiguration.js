// Module ID: 11067
// Function ID: 11068
// Name: includeCommonConfiguration
// Dependencies: [11068, 11069, 11064, 11070, 11071, 11072, 11073]
// Exports: includeCommonConfiguration

// Module 11067 (includeCommonConfiguration)
import _mod11064 from "module_11064" /* 11064 */;
import _mod11068 from "module_11068" /* 11068 */;
import _mod11069 from "module_11069" /* 11069 */;
import _mod11070 from "module_11070" /* 11070 */;
import _mod11071 from "module_11071" /* 11071 */;
import _mod11072 from "module_11072" /* 11072 */;
import _mod11073 from "module_11073" /* 11073 */;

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
const module_11068 = fn(_mod11068);
const module_11069 = fn(_mod11069);
const module_11064 = fn(_mod11064);
const module_11070 = fn(_mod11070);
const module_11071 = fn(_mod11071);
const module_11072 = fn(_mod11072);
const module_11073 = fn(_mod11073);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11072.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11073.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11069.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11064.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11068.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11064.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11070.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11071.default(flag);
  push4(_default7);
  return parsers;
}
