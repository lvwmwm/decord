// Module ID: 11764
// Function ID: 11765
// Name: includeCommonConfiguration
// Dependencies: [11765, 11766, 11761, 11767, 11768, 11769, 11770]
// Exports: includeCommonConfiguration

// Module 11764 (includeCommonConfiguration)
import _mod11761 from "module_11761" /* 11761 */;
import _mod11765 from "module_11765" /* 11765 */;
import _mod11766 from "module_11766" /* 11766 */;
import _mod11767 from "module_11767" /* 11767 */;
import _mod11768 from "module_11768" /* 11768 */;
import _mod11769 from "module_11769" /* 11769 */;
import _mod11770 from "module_11770" /* 11770 */;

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
const module_11765 = fn(_mod11765);
const module_11766 = fn(_mod11766);
const module_11761 = fn(_mod11761);
const module_11767 = fn(_mod11767);
const module_11768 = fn(_mod11768);
const module_11769 = fn(_mod11769);
const module_11770 = fn(_mod11770);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11769.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11770.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11766.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11761.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11765.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11761.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11767.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11768.default(flag);
  push4(_default7);
  return parsers;
}
