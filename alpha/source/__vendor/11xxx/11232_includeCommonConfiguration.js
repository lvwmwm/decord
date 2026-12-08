// Module ID: 11232
// Function ID: 11233
// Name: includeCommonConfiguration
// Dependencies: [11233, 11234, 11229, 11235, 11236, 11237, 11238]
// Exports: includeCommonConfiguration

// Module 11232 (includeCommonConfiguration)
import _mod11229 from "module_11229" /* 11229 */;
import _mod11233 from "module_11233" /* 11233 */;
import _mod11234 from "module_11234" /* 11234 */;
import _mod11235 from "module_11235" /* 11235 */;
import _mod11236 from "module_11236" /* 11236 */;
import _mod11237 from "module_11237" /* 11237 */;
import _mod11238 from "module_11238" /* 11238 */;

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
const module_11233 = fn(_mod11233);
const module_11234 = fn(_mod11234);
const module_11229 = fn(_mod11229);
const module_11235 = fn(_mod11235);
const module_11236 = fn(_mod11236);
const module_11237 = fn(_mod11237);
const module_11238 = fn(_mod11238);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11237.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11238.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11234.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11229.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11233.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11229.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11235.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11236.default(flag);
  push4(_default7);
  return parsers;
}
