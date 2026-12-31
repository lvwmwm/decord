// Module ID: 11928
// Function ID: 11929
// Name: includeCommonConfiguration
// Dependencies: [11929, 11930, 11925, 11931, 11932, 11933, 11934]
// Exports: includeCommonConfiguration

// Module 11928 (includeCommonConfiguration)
import _mod11925 from "module_11925" /* 11925 */;
import _mod11929 from "module_11929" /* 11929 */;
import _mod11930 from "module_11930" /* 11930 */;
import _mod11931 from "module_11931" /* 11931 */;
import _mod11932 from "module_11932" /* 11932 */;
import _mod11933 from "module_11933" /* 11933 */;
import _mod11934 from "module_11934" /* 11934 */;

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
const module_11929 = fn(_mod11929);
const module_11930 = fn(_mod11930);
const module_11925 = fn(_mod11925);
const module_11931 = fn(_mod11931);
const module_11932 = fn(_mod11932);
const module_11933 = fn(_mod11933);
const module_11934 = fn(_mod11934);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11933.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11934.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11930.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11925.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11929.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11925.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11931.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11932.default(flag);
  push4(_default7);
  return parsers;
}
