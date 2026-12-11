// Module ID: 11262
// Function ID: 11263
// Dependencies: [41, 42, 11263, 11273, 11274, 11275, 11276, 11277, 11278, 11280, 11281, 11282, 11285, 11288, 11290, 11291, 11293, 11294, 11295, 11296, 11297, 11298, 11299, 11300, 11301]

// Module 11262
import _mod11263 from "module_11263" /* 11263 */;
import _mod11273 from "module_11273" /* 11273 */;
import _mod11274 from "module_11274" /* 11274 */;
import _mod11275 from "module_11275" /* 11275 */;
import _mod11276 from "module_11276" /* 11276 */;
import _mod11277 from "module_11277" /* 11277 */;
import _mod11278 from "module_11278" /* 11278 */;
import _mod11280 from "module_11280" /* 11280 */;
import _mod11281 from "module_11281" /* 11281 */;
import _mod11282 from "module_11282" /* 11282 */;
import _mod11285 from "module_11285" /* 11285 */;
import _mod11288 from "module_11288" /* 11288 */;
import _mod11290 from "module_11290" /* 11290 */;
import _mod11291 from "module_11291" /* 11291 */;
import _mod11293 from "module_11293" /* 11293 */;
import _mod11294 from "module_11294" /* 11294 */;
import _mod11295 from "module_11295" /* 11295 */;
import _mod11296 from "module_11296" /* 11296 */;
import _mod11297 from "module_11297" /* 11297 */;
import _mod11298 from "module_11298" /* 11298 */;
import _mod11299 from "module_11299" /* 11299 */;
import _mod11300 from "module_11300" /* 11300 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11301 */;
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
const module_11263 = fn(_mod11263);
const module_11273 = fn(_mod11273);
const module_11274 = fn(_mod11274);
const module_11275 = fn(_mod11275);
const module_11276 = fn(_mod11276);
const module_11277 = fn(_mod11277);
const module_11278 = fn(_mod11278);
const module_11280 = fn(_mod11280);
const module_11281 = fn(_mod11281);
const module_11282 = fn(_mod11282);
const module_11285 = fn(_mod11285);
const module_11288 = fn(_mod11288);
const module_11290 = fn(_mod11290);
const module_11291 = fn(_mod11291);
const module_11293 = fn(_mod11293);
const module_11294 = fn(_mod11294);
const module_11295 = fn(_mod11295);
const module_11296 = fn(_mod11296);
const module_11297 = fn(_mod11297);
const module_11298 = fn(_mod11298);
const module_11299 = fn(_mod11299);
const module_11300 = fn(_mod11300);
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
    const _default = new module_11288.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11290.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11275.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11293.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11295.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11300.default();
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
      items = [new module_11294.default(flag2), , , , , , , , ];
      new module_11294.default(flag2);
      items[1] = new module_11263.default(flag);
      new module_11263.default(flag);
      items[2] = new module_11273.default();
      new module_11273.default();
      items[3] = new module_11274.default(flag2);
      new module_11274.default(flag2);
      items[4] = new module_11291.default();
      new module_11291.default();
      items[5] = new module_11277.default();
      new module_11277.default();
      items[6] = new module_11278.default(flag);
      new module_11278.default(flag);
      items[7] = new module_11280.default(flag);
      new module_11280.default(flag);
      items[8] = new module_11281.default(flag);
      new module_11281.default(flag);
      items1 = [new module_11285.default()];
      new module_11285.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11276.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11297.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11296.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11298.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11285.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11299.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11282.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
