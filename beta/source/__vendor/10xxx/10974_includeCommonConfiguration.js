// Module ID: 10974
// Function ID: 10975
// Name: includeCommonConfiguration
// Dependencies: [10975, 10976, 10971, 10977, 10978, 10979, 10980]
// Exports: includeCommonConfiguration

// Module 10974 (includeCommonConfiguration)
import _mod10971 from "module_10971" /* 10971 */;
import _mod10975 from "module_10975" /* 10975 */;
import _mod10976 from "module_10976" /* 10976 */;
import _mod10977 from "module_10977" /* 10977 */;
import _mod10978 from "module_10978" /* 10978 */;
import _mod10979 from "module_10979" /* 10979 */;
import _mod10980 from "module_10980" /* 10980 */;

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
const module_10975 = fn(_mod10975);
const module_10976 = fn(_mod10976);
const module_10971 = fn(_mod10971);
const module_10977 = fn(_mod10977);
const module_10978 = fn(_mod10978);
const module_10979 = fn(_mod10979);
const module_10980 = fn(_mod10980);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_10979.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_10980.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_10976.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_10971.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_10975.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_10971.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_10977.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_10978.default(flag);
  push4(_default7);
  return parsers;
}
