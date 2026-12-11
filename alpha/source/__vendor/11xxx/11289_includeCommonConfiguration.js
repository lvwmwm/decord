// Module ID: 11289
// Function ID: 11290
// Name: includeCommonConfiguration
// Dependencies: [11290, 11291, 11286, 11292, 11293, 11294, 11295]
// Exports: includeCommonConfiguration

// Module 11289 (includeCommonConfiguration)
import _mod11286 from "module_11286" /* 11286 */;
import _mod11290 from "module_11290" /* 11290 */;
import _mod11291 from "module_11291" /* 11291 */;
import _mod11292 from "module_11292" /* 11292 */;
import _mod11293 from "module_11293" /* 11293 */;
import _mod11294 from "module_11294" /* 11294 */;
import _mod11295 from "module_11295" /* 11295 */;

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
const module_11290 = fn(_mod11290);
const module_11291 = fn(_mod11291);
const module_11286 = fn(_mod11286);
const module_11292 = fn(_mod11292);
const module_11293 = fn(_mod11293);
const module_11294 = fn(_mod11294);
const module_11295 = fn(_mod11295);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11294.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11295.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11291.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11286.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11290.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11286.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11292.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11293.default(flag);
  push4(_default7);
  return parsers;
}
