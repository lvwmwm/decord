// Module ID: 11627
// Function ID: 11628
// Name: includeCommonConfiguration
// Dependencies: [11628, 11629, 11624, 11630, 11631, 11632, 11633]
// Exports: includeCommonConfiguration

// Module 11627 (includeCommonConfiguration)
import _mod11624 from "module_11624" /* 11624 */;
import _mod11628 from "module_11628" /* 11628 */;
import _mod11629 from "module_11629" /* 11629 */;
import _mod11630 from "module_11630" /* 11630 */;
import _mod11631 from "module_11631" /* 11631 */;
import _mod11632 from "module_11632" /* 11632 */;
import _mod11633 from "module_11633" /* 11633 */;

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
const module_11628 = fn(_mod11628);
const module_11629 = fn(_mod11629);
const module_11624 = fn(_mod11624);
const module_11630 = fn(_mod11630);
const module_11631 = fn(_mod11631);
const module_11632 = fn(_mod11632);
const module_11633 = fn(_mod11633);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11632.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11633.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11629.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11624.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11628.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11624.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11630.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11631.default(flag);
  push4(_default7);
  return parsers;
}
