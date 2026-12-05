// Module ID: 11185
// Function ID: 11186
// Name: includeCommonConfiguration
// Dependencies: [11186, 11187, 11182, 11188, 11189, 11190, 11191]
// Exports: includeCommonConfiguration

// Module 11185 (includeCommonConfiguration)
import _mod11182 from "module_11182" /* 11182 */;
import _mod11186 from "module_11186" /* 11186 */;
import _mod11187 from "module_11187" /* 11187 */;
import _mod11188 from "module_11188" /* 11188 */;
import _mod11189 from "module_11189" /* 11189 */;
import _mod11190 from "module_11190" /* 11190 */;
import _mod11191 from "module_11191" /* 11191 */;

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
const module_11186 = fn(_mod11186);
const module_11187 = fn(_mod11187);
const module_11182 = fn(_mod11182);
const module_11188 = fn(_mod11188);
const module_11189 = fn(_mod11189);
const module_11190 = fn(_mod11190);
const module_11191 = fn(_mod11191);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11190.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11191.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11187.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11182.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11186.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11182.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11188.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11189.default(flag);
  push4(_default7);
  return parsers;
}
