// Module ID: 11275
// Function ID: 11276
// Dependencies: [41, 42, 11276, 11286, 11287, 11288, 11289, 11290, 11291, 11293, 11294, 11295, 11298, 11301, 11303, 11304, 11306, 11307, 11308, 11309, 11310, 11311, 11312, 11313, 11314]

// Module 11275
import _mod11276 from "module_11276" /* 11276 */;
import _mod11286 from "module_11286" /* 11286 */;
import _mod11287 from "module_11287" /* 11287 */;
import _mod11288 from "module_11288" /* 11288 */;
import _mod11289 from "module_11289" /* 11289 */;
import _mod11290 from "module_11290" /* 11290 */;
import _mod11291 from "module_11291" /* 11291 */;
import _mod11293 from "module_11293" /* 11293 */;
import _mod11294 from "module_11294" /* 11294 */;
import _mod11295 from "module_11295" /* 11295 */;
import _mod11298 from "module_11298" /* 11298 */;
import _mod11301 from "module_11301" /* 11301 */;
import _mod11303 from "module_11303" /* 11303 */;
import _mod11304 from "module_11304" /* 11304 */;
import _mod11306 from "module_11306" /* 11306 */;
import _mod11307 from "module_11307" /* 11307 */;
import _mod11308 from "module_11308" /* 11308 */;
import _mod11309 from "module_11309" /* 11309 */;
import _mod11310 from "module_11310" /* 11310 */;
import _mod11311 from "module_11311" /* 11311 */;
import _mod11312 from "module_11312" /* 11312 */;
import _mod11313 from "module_11313" /* 11313 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11314 */;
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
const module_11276 = fn(_mod11276);
const module_11286 = fn(_mod11286);
const module_11287 = fn(_mod11287);
const module_11288 = fn(_mod11288);
const module_11289 = fn(_mod11289);
const module_11290 = fn(_mod11290);
const module_11291 = fn(_mod11291);
const module_11293 = fn(_mod11293);
const module_11294 = fn(_mod11294);
const module_11295 = fn(_mod11295);
const module_11298 = fn(_mod11298);
const module_11301 = fn(_mod11301);
const module_11303 = fn(_mod11303);
const module_11304 = fn(_mod11304);
const module_11306 = fn(_mod11306);
const module_11307 = fn(_mod11307);
const module_11308 = fn(_mod11308);
const module_11309 = fn(_mod11309);
const module_11310 = fn(_mod11310);
const module_11311 = fn(_mod11311);
const module_11312 = fn(_mod11312);
const module_11313 = fn(_mod11313);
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
    const _default = new module_11301.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11303.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11288.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11306.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11308.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11313.default();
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
      items = [new module_11307.default(flag2), , , , , , , , ];
      new module_11307.default(flag2);
      items[1] = new module_11276.default(flag);
      new module_11276.default(flag);
      items[2] = new module_11286.default();
      new module_11286.default();
      items[3] = new module_11287.default(flag2);
      new module_11287.default(flag2);
      items[4] = new module_11304.default();
      new module_11304.default();
      items[5] = new module_11290.default();
      new module_11290.default();
      items[6] = new module_11291.default(flag);
      new module_11291.default(flag);
      items[7] = new module_11293.default(flag);
      new module_11293.default(flag);
      items[8] = new module_11294.default(flag);
      new module_11294.default(flag);
      items1 = [new module_11298.default()];
      new module_11298.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11289.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11310.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11309.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11311.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11298.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11312.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11295.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
