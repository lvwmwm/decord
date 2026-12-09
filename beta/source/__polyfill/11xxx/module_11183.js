// Module ID: 11183
// Function ID: 11184
// Dependencies: [41, 42, 11184, 11194, 11195, 11196, 11197, 11198, 11199, 11201, 11202, 11203, 11206, 11209, 11211, 11212, 11214, 11215, 11216, 11217, 11218, 11219, 11220, 11221, 11222]

// Module 11183
import _mod11184 from "module_11184" /* 11184 */;
import _mod11194 from "module_11194" /* 11194 */;
import _mod11195 from "module_11195" /* 11195 */;
import _mod11196 from "module_11196" /* 11196 */;
import _mod11197 from "module_11197" /* 11197 */;
import _mod11198 from "module_11198" /* 11198 */;
import _mod11199 from "module_11199" /* 11199 */;
import _mod11201 from "module_11201" /* 11201 */;
import _mod11202 from "module_11202" /* 11202 */;
import _mod11203 from "module_11203" /* 11203 */;
import _mod11206 from "module_11206" /* 11206 */;
import _mod11209 from "module_11209" /* 11209 */;
import _mod11211 from "module_11211" /* 11211 */;
import _mod11212 from "module_11212" /* 11212 */;
import _mod11214 from "module_11214" /* 11214 */;
import _mod11215 from "module_11215" /* 11215 */;
import _mod11216 from "module_11216" /* 11216 */;
import _mod11217 from "module_11217" /* 11217 */;
import _mod11218 from "module_11218" /* 11218 */;
import _mod11219 from "module_11219" /* 11219 */;
import _mod11220 from "module_11220" /* 11220 */;
import _mod11221 from "module_11221" /* 11221 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11222 */;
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
const module_11184 = fn(_mod11184);
const module_11194 = fn(_mod11194);
const module_11195 = fn(_mod11195);
const module_11196 = fn(_mod11196);
const module_11197 = fn(_mod11197);
const module_11198 = fn(_mod11198);
const module_11199 = fn(_mod11199);
const module_11201 = fn(_mod11201);
const module_11202 = fn(_mod11202);
const module_11203 = fn(_mod11203);
const module_11206 = fn(_mod11206);
const module_11209 = fn(_mod11209);
const module_11211 = fn(_mod11211);
const module_11212 = fn(_mod11212);
const module_11214 = fn(_mod11214);
const module_11215 = fn(_mod11215);
const module_11216 = fn(_mod11216);
const module_11217 = fn(_mod11217);
const module_11218 = fn(_mod11218);
const module_11219 = fn(_mod11219);
const module_11220 = fn(_mod11220);
const module_11221 = fn(_mod11221);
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
    const _default = new module_11209.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11211.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11196.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11214.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11216.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11221.default();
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
      items = [new module_11215.default(flag2), , , , , , , , ];
      new module_11215.default(flag2);
      items[1] = new module_11184.default(flag);
      new module_11184.default(flag);
      items[2] = new module_11194.default();
      new module_11194.default();
      items[3] = new module_11195.default(flag2);
      new module_11195.default(flag2);
      items[4] = new module_11212.default();
      new module_11212.default();
      items[5] = new module_11198.default();
      new module_11198.default();
      items[6] = new module_11199.default(flag);
      new module_11199.default(flag);
      items[7] = new module_11201.default(flag);
      new module_11201.default(flag);
      items[8] = new module_11202.default(flag);
      new module_11202.default(flag);
      items1 = [new module_11206.default()];
      new module_11206.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11197.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11218.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11217.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11219.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11206.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11220.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11203.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
