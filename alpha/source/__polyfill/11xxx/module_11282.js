// Module ID: 11282
// Function ID: 11283
// Dependencies: [41, 42, 11283, 11293, 11294, 11295, 11296, 11297, 11298, 11300, 11301, 11302, 11305, 11308, 11310, 11311, 11313, 11314, 11315, 11316, 11317, 11318, 11319, 11320, 11321]

// Module 11282
import _mod11283 from "module_11283" /* 11283 */;
import _mod11293 from "module_11293" /* 11293 */;
import _mod11294 from "module_11294" /* 11294 */;
import _mod11295 from "module_11295" /* 11295 */;
import _mod11296 from "module_11296" /* 11296 */;
import _mod11297 from "module_11297" /* 11297 */;
import _mod11298 from "module_11298" /* 11298 */;
import _mod11300 from "module_11300" /* 11300 */;
import _mod11301 from "module_11301" /* 11301 */;
import _mod11302 from "module_11302" /* 11302 */;
import _mod11305 from "module_11305" /* 11305 */;
import _mod11308 from "module_11308" /* 11308 */;
import _mod11310 from "module_11310" /* 11310 */;
import _mod11311 from "module_11311" /* 11311 */;
import _mod11313 from "module_11313" /* 11313 */;
import _mod11314 from "module_11314" /* 11314 */;
import _mod11315 from "module_11315" /* 11315 */;
import _mod11316 from "module_11316" /* 11316 */;
import _mod11317 from "module_11317" /* 11317 */;
import _mod11318 from "module_11318" /* 11318 */;
import _mod11319 from "module_11319" /* 11319 */;
import _mod11320 from "module_11320" /* 11320 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11321 */;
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
const module_11283 = fn(_mod11283);
const module_11293 = fn(_mod11293);
const module_11294 = fn(_mod11294);
const module_11295 = fn(_mod11295);
const module_11296 = fn(_mod11296);
const module_11297 = fn(_mod11297);
const module_11298 = fn(_mod11298);
const module_11300 = fn(_mod11300);
const module_11301 = fn(_mod11301);
const module_11302 = fn(_mod11302);
const module_11305 = fn(_mod11305);
const module_11308 = fn(_mod11308);
const module_11310 = fn(_mod11310);
const module_11311 = fn(_mod11311);
const module_11313 = fn(_mod11313);
const module_11314 = fn(_mod11314);
const module_11315 = fn(_mod11315);
const module_11316 = fn(_mod11316);
const module_11317 = fn(_mod11317);
const module_11318 = fn(_mod11318);
const module_11319 = fn(_mod11319);
const module_11320 = fn(_mod11320);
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
    const _default = new module_11308.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11310.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11295.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11313.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11315.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11320.default();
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
      items = [new module_11314.default(flag2), , , , , , , , ];
      new module_11314.default(flag2);
      items[1] = new module_11283.default(flag);
      new module_11283.default(flag);
      items[2] = new module_11293.default();
      new module_11293.default();
      items[3] = new module_11294.default(flag2);
      new module_11294.default(flag2);
      items[4] = new module_11311.default();
      new module_11311.default();
      items[5] = new module_11297.default();
      new module_11297.default();
      items[6] = new module_11298.default(flag);
      new module_11298.default(flag);
      items[7] = new module_11300.default(flag);
      new module_11300.default(flag);
      items[8] = new module_11301.default(flag);
      new module_11301.default(flag);
      items1 = [new module_11305.default()];
      new module_11305.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11296.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11317.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11316.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11318.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11305.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11319.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11302.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
