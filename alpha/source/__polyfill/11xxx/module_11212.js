// Module ID: 11212
// Function ID: 11213
// Dependencies: [41, 42, 11213, 11223, 11224, 11225, 11226, 11227, 11228, 11230, 11231, 11232, 11235, 11238, 11240, 11241, 11243, 11244, 11245, 11246, 11247, 11248, 11249, 11250, 11251]

// Module 11212
import _mod11213 from "module_11213" /* 11213 */;
import _mod11223 from "module_11223" /* 11223 */;
import _mod11224 from "module_11224" /* 11224 */;
import _mod11225 from "module_11225" /* 11225 */;
import _mod11226 from "module_11226" /* 11226 */;
import _mod11227 from "module_11227" /* 11227 */;
import _mod11228 from "module_11228" /* 11228 */;
import _mod11230 from "module_11230" /* 11230 */;
import _mod11231 from "module_11231" /* 11231 */;
import _mod11232 from "module_11232" /* 11232 */;
import _mod11235 from "module_11235" /* 11235 */;
import _mod11238 from "module_11238" /* 11238 */;
import _mod11240 from "module_11240" /* 11240 */;
import _mod11241 from "module_11241" /* 11241 */;
import _mod11243 from "module_11243" /* 11243 */;
import _mod11244 from "module_11244" /* 11244 */;
import _mod11245 from "module_11245" /* 11245 */;
import _mod11246 from "module_11246" /* 11246 */;
import _mod11247 from "module_11247" /* 11247 */;
import _mod11248 from "module_11248" /* 11248 */;
import _mod11249 from "module_11249" /* 11249 */;
import _mod11250 from "module_11250" /* 11250 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11251 */;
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
const module_11213 = fn(_mod11213);
const module_11223 = fn(_mod11223);
const module_11224 = fn(_mod11224);
const module_11225 = fn(_mod11225);
const module_11226 = fn(_mod11226);
const module_11227 = fn(_mod11227);
const module_11228 = fn(_mod11228);
const module_11230 = fn(_mod11230);
const module_11231 = fn(_mod11231);
const module_11232 = fn(_mod11232);
const module_11235 = fn(_mod11235);
const module_11238 = fn(_mod11238);
const module_11240 = fn(_mod11240);
const module_11241 = fn(_mod11241);
const module_11243 = fn(_mod11243);
const module_11244 = fn(_mod11244);
const module_11245 = fn(_mod11245);
const module_11246 = fn(_mod11246);
const module_11247 = fn(_mod11247);
const module_11248 = fn(_mod11248);
const module_11249 = fn(_mod11249);
const module_11250 = fn(_mod11250);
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
    const _default = new module_11238.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11240.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11225.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11243.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11245.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11250.default();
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
      items = [new module_11244.default(flag2), , , , , , , , ];
      new module_11244.default(flag2);
      items[1] = new module_11213.default(flag);
      new module_11213.default(flag);
      items[2] = new module_11223.default();
      new module_11223.default();
      items[3] = new module_11224.default(flag2);
      new module_11224.default(flag2);
      items[4] = new module_11241.default();
      new module_11241.default();
      items[5] = new module_11227.default();
      new module_11227.default();
      items[6] = new module_11228.default(flag);
      new module_11228.default(flag);
      items[7] = new module_11230.default(flag);
      new module_11230.default(flag);
      items[8] = new module_11231.default(flag);
      new module_11231.default(flag);
      items1 = [new module_11235.default()];
      new module_11235.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11226.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11247.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11246.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11248.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11235.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11249.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11232.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
