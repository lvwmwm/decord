// Module ID: 11430
// Function ID: 11431
// Name: includeCommonConfiguration
// Dependencies: [11431, 11432, 11427, 11433, 11434, 11435, 11436]
// Exports: includeCommonConfiguration

// Module 11430 (includeCommonConfiguration)
import _mod11427 from "module_11427" /* 11427 */;
import _mod11431 from "module_11431" /* 11431 */;
import _mod11432 from "module_11432" /* 11432 */;
import _mod11433 from "module_11433" /* 11433 */;
import _mod11434 from "module_11434" /* 11434 */;
import _mod11435 from "module_11435" /* 11435 */;
import _mod11436 from "module_11436" /* 11436 */;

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
const module_11431 = fn(_mod11431);
const module_11432 = fn(_mod11432);
const module_11427 = fn(_mod11427);
const module_11433 = fn(_mod11433);
const module_11434 = fn(_mod11434);
const module_11435 = fn(_mod11435);
const module_11436 = fn(_mod11436);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11435.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11436.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11432.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11427.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11431.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11427.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11433.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11434.default(flag);
  push4(_default7);
  return parsers;
}
