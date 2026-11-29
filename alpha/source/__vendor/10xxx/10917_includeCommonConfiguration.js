// Module ID: 10917
// Function ID: 10918
// Name: includeCommonConfiguration
// Dependencies: [10918, 10919, 10914, 10920, 10921, 10922, 10923]
// Exports: includeCommonConfiguration

// Module 10917 (includeCommonConfiguration)
import _mod10914 from "module_10914" /* 10914 */;
import _mod10918 from "module_10918" /* 10918 */;
import _mod10919 from "module_10919" /* 10919 */;
import _mod10920 from "module_10920" /* 10920 */;
import _mod10921 from "module_10921" /* 10921 */;
import _mod10922 from "module_10922" /* 10922 */;
import _mod10923 from "module_10923" /* 10923 */;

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
const module_10918 = fn(_mod10918);
const module_10919 = fn(_mod10919);
const module_10914 = fn(_mod10914);
const module_10920 = fn(_mod10920);
const module_10921 = fn(_mod10921);
const module_10922 = fn(_mod10922);
const module_10923 = fn(_mod10923);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_10922.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_10923.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_10919.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_10914.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_10918.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_10914.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_10920.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_10921.default(flag);
  push4(_default7);
  return parsers;
}
