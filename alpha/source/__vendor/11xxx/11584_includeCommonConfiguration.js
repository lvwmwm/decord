// Module ID: 11584
// Function ID: 11585
// Name: includeCommonConfiguration
// Dependencies: [11585, 11586, 11581, 11587, 11588, 11589, 11590]
// Exports: includeCommonConfiguration

// Module 11584 (includeCommonConfiguration)
import _mod11581 from "module_11581" /* 11581 */;
import _mod11585 from "module_11585" /* 11585 */;
import _mod11586 from "module_11586" /* 11586 */;
import _mod11587 from "module_11587" /* 11587 */;
import _mod11588 from "module_11588" /* 11588 */;
import _mod11589 from "module_11589" /* 11589 */;
import _mod11590 from "module_11590" /* 11590 */;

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
const module_11585 = fn(_mod11585);
const module_11586 = fn(_mod11586);
const module_11581 = fn(_mod11581);
const module_11587 = fn(_mod11587);
const module_11588 = fn(_mod11588);
const module_11589 = fn(_mod11589);
const module_11590 = fn(_mod11590);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11589.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11590.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11586.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11581.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11585.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11581.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11587.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11588.default(flag);
  push4(_default7);
  return parsers;
}
