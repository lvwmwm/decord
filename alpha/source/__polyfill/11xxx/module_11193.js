// Module ID: 11193
// Function ID: 11194
// Dependencies: [41, 42, 11194, 11204, 11205, 11206, 11207, 11208, 11209, 11211, 11212, 11213, 11216, 11219, 11221, 11222, 11224, 11225, 11226, 11227, 11228, 11229, 11230, 11231, 11232]

// Module 11193
import _mod11194 from "module_11194" /* 11194 */;
import _mod11204 from "module_11204" /* 11204 */;
import _mod11205 from "module_11205" /* 11205 */;
import _mod11206 from "module_11206" /* 11206 */;
import _mod11207 from "module_11207" /* 11207 */;
import _mod11208 from "module_11208" /* 11208 */;
import _mod11209 from "module_11209" /* 11209 */;
import _mod11211 from "module_11211" /* 11211 */;
import _mod11212 from "module_11212" /* 11212 */;
import _mod11213 from "module_11213" /* 11213 */;
import _mod11216 from "module_11216" /* 11216 */;
import _mod11219 from "module_11219" /* 11219 */;
import _mod11221 from "module_11221" /* 11221 */;
import _mod11222 from "module_11222" /* 11222 */;
import _mod11224 from "module_11224" /* 11224 */;
import _mod11225 from "module_11225" /* 11225 */;
import _mod11226 from "module_11226" /* 11226 */;
import _mod11227 from "module_11227" /* 11227 */;
import _mod11228 from "module_11228" /* 11228 */;
import _mod11229 from "module_11229" /* 11229 */;
import _mod11230 from "module_11230" /* 11230 */;
import _mod11231 from "module_11231" /* 11231 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11232 */;
import _classCallCheck from "_classCallCheck" /* 41 */;
import _createClass from "_createClass" /* 42 */;

let fn = this;
if (this) {
  fn = this.__importDefault;
}
if (!fn) {
  fn = (__esModule) => {
    let tmp2;
    const tmp = __esModule;
    if (!tmp) {
      tmp2 = { default: __esModule };
      const obj = { default: __esModule };
    } else {
      tmp2 = __esModule;
    }
    return tmp2;
  };
}
const module_11194 = fn(_mod11194);
const module_11204 = fn(_mod11204);
const module_11205 = fn(_mod11205);
const module_11206 = fn(_mod11206);
const module_11207 = fn(_mod11207);
const module_11208 = fn(_mod11208);
const module_11209 = fn(_mod11209);
const module_11211 = fn(_mod11211);
const module_11212 = fn(_mod11212);
const module_11213 = fn(_mod11213);
const module_11216 = fn(_mod11216);
const module_11219 = fn(_mod11219);
const module_11221 = fn(_mod11221);
const module_11222 = fn(_mod11222);
const module_11224 = fn(_mod11224);
const module_11225 = fn(_mod11225);
const module_11226 = fn(_mod11226);
const module_11227 = fn(_mod11227);
const module_11228 = fn(_mod11228);
const module_11229 = fn(_mod11229);
const module_11230 = fn(_mod11230);
const module_11231 = fn(_mod11231);
class ENDefaultConfiguration {
  constructor() {
    _classCallCheck(this, ENDefaultConfiguration);
  }
}
const entry = {
  key: "createCasualConfiguration",
  value: function createCasualConfiguration() {
    let flag = arg0;
    if (arg0 === undefined) {
      flag = false;
    }
    const configuration = this.createConfiguration(false, flag);
    const parsers = configuration.parsers;
    const push = parsers.push;
    const _default = new module_11219.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11221.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11206.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11224.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11226.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11231.default();
    push6(_default5);
    return configuration;
  }
};
let items = [
  entry,
  {
    key: "createConfiguration",
    value: function createConfiguration(flag) {
      let items;
      let items1;
      if (flag === undefined) {
        flag = true;
      }
      let flag2 = arg1;
      if (arg1 === undefined) {
        flag2 = false;
      }
      const obj = { parsers: items, refiners: items1 };
      const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
      items = [new module_11225.default(flag2), , , , , , , , ];
      new module_11225.default(flag2);
      items[1] = new module_11194.default(flag);
      new module_11194.default(flag);
      items[2] = new module_11204.default();
      new module_11204.default();
      items[3] = new module_11205.default(flag2);
      new module_11205.default(flag2);
      items[4] = new module_11222.default();
      new module_11222.default();
      items[5] = new module_11208.default();
      new module_11208.default();
      items[6] = new module_11209.default(flag);
      new module_11209.default(flag);
      items[7] = new module_11211.default(flag);
      new module_11211.default(flag);
      items[8] = new module_11212.default(flag);
      new module_11212.default(flag);
      items1 = [new module_11216.default()];
      new module_11216.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11207.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11228.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11227.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11229.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11216.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11230.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11213.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
