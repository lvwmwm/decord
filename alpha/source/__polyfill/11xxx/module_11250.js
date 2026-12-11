// Module ID: 11250
// Function ID: 11251
// Dependencies: [41, 42, 11251, 11261, 11262, 11263, 11264, 11265, 11266, 11268, 11269, 11270, 11273, 11276, 11278, 11279, 11281, 11282, 11283, 11284, 11285, 11286, 11287, 11288, 11289]

// Module 11250
import _mod11251 from "module_11251" /* 11251 */;
import _mod11261 from "module_11261" /* 11261 */;
import _mod11262 from "module_11262" /* 11262 */;
import _mod11263 from "module_11263" /* 11263 */;
import _mod11264 from "module_11264" /* 11264 */;
import _mod11265 from "module_11265" /* 11265 */;
import _mod11266 from "module_11266" /* 11266 */;
import _mod11268 from "module_11268" /* 11268 */;
import _mod11269 from "module_11269" /* 11269 */;
import _mod11270 from "module_11270" /* 11270 */;
import _mod11273 from "module_11273" /* 11273 */;
import _mod11276 from "module_11276" /* 11276 */;
import _mod11278 from "module_11278" /* 11278 */;
import _mod11279 from "module_11279" /* 11279 */;
import _mod11281 from "module_11281" /* 11281 */;
import _mod11282 from "module_11282" /* 11282 */;
import _mod11283 from "module_11283" /* 11283 */;
import _mod11284 from "module_11284" /* 11284 */;
import _mod11285 from "module_11285" /* 11285 */;
import _mod11286 from "module_11286" /* 11286 */;
import _mod11287 from "module_11287" /* 11287 */;
import _mod11288 from "module_11288" /* 11288 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11289 */;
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
const module_11251 = fn(_mod11251);
const module_11261 = fn(_mod11261);
const module_11262 = fn(_mod11262);
const module_11263 = fn(_mod11263);
const module_11264 = fn(_mod11264);
const module_11265 = fn(_mod11265);
const module_11266 = fn(_mod11266);
const module_11268 = fn(_mod11268);
const module_11269 = fn(_mod11269);
const module_11270 = fn(_mod11270);
const module_11273 = fn(_mod11273);
const module_11276 = fn(_mod11276);
const module_11278 = fn(_mod11278);
const module_11279 = fn(_mod11279);
const module_11281 = fn(_mod11281);
const module_11282 = fn(_mod11282);
const module_11283 = fn(_mod11283);
const module_11284 = fn(_mod11284);
const module_11285 = fn(_mod11285);
const module_11286 = fn(_mod11286);
const module_11287 = fn(_mod11287);
const module_11288 = fn(_mod11288);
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
    const _default = new module_11276.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11278.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11263.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11281.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11283.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11288.default();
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
      items = [new module_11282.default(flag2), , , , , , , , ];
      new module_11282.default(flag2);
      items[1] = new module_11251.default(flag);
      new module_11251.default(flag);
      items[2] = new module_11261.default();
      new module_11261.default();
      items[3] = new module_11262.default(flag2);
      new module_11262.default(flag2);
      items[4] = new module_11279.default();
      new module_11279.default();
      items[5] = new module_11265.default();
      new module_11265.default();
      items[6] = new module_11266.default(flag);
      new module_11266.default(flag);
      items[7] = new module_11268.default(flag);
      new module_11268.default(flag);
      items[8] = new module_11269.default(flag);
      new module_11269.default(flag);
      items1 = [new module_11273.default()];
      new module_11273.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11264.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11285.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11284.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11286.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11273.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11287.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11270.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
