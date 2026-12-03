// Module ID: 11028
// Function ID: 11029
// Dependencies: [41, 42, 11029, 11039, 11040, 11041, 11042, 11043, 11044, 11046, 11047, 11048, 11051, 11054, 11056, 11057, 11059, 11060, 11061, 11062, 11063, 11064, 11065, 11066, 11067]

// Module 11028
import _mod11029 from "module_11029" /* 11029 */;
import _mod11039 from "module_11039" /* 11039 */;
import _mod11040 from "module_11040" /* 11040 */;
import _mod11041 from "module_11041" /* 11041 */;
import _mod11042 from "module_11042" /* 11042 */;
import _mod11043 from "module_11043" /* 11043 */;
import _mod11044 from "module_11044" /* 11044 */;
import _mod11046 from "module_11046" /* 11046 */;
import _mod11047 from "module_11047" /* 11047 */;
import _mod11048 from "module_11048" /* 11048 */;
import _mod11051 from "module_11051" /* 11051 */;
import _mod11054 from "module_11054" /* 11054 */;
import _mod11056 from "module_11056" /* 11056 */;
import _mod11057 from "module_11057" /* 11057 */;
import _mod11059 from "module_11059" /* 11059 */;
import _mod11060 from "module_11060" /* 11060 */;
import _mod11061 from "module_11061" /* 11061 */;
import _mod11062 from "module_11062" /* 11062 */;
import _mod11063 from "module_11063" /* 11063 */;
import _mod11064 from "module_11064" /* 11064 */;
import _mod11065 from "module_11065" /* 11065 */;
import _mod11066 from "module_11066" /* 11066 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11067 */;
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
const module_11029 = fn(_mod11029);
const module_11039 = fn(_mod11039);
const module_11040 = fn(_mod11040);
const module_11041 = fn(_mod11041);
const module_11042 = fn(_mod11042);
const module_11043 = fn(_mod11043);
const module_11044 = fn(_mod11044);
const module_11046 = fn(_mod11046);
const module_11047 = fn(_mod11047);
const module_11048 = fn(_mod11048);
const module_11051 = fn(_mod11051);
const module_11054 = fn(_mod11054);
const module_11056 = fn(_mod11056);
const module_11057 = fn(_mod11057);
const module_11059 = fn(_mod11059);
const module_11060 = fn(_mod11060);
const module_11061 = fn(_mod11061);
const module_11062 = fn(_mod11062);
const module_11063 = fn(_mod11063);
const module_11064 = fn(_mod11064);
const module_11065 = fn(_mod11065);
const module_11066 = fn(_mod11066);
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
    const _default = new module_11054.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11056.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11041.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11059.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11061.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11066.default();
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
      items = [new module_11060.default(flag2), , , , , , , , ];
      new module_11060.default(flag2);
      items[1] = new module_11029.default(flag);
      new module_11029.default(flag);
      items[2] = new module_11039.default();
      new module_11039.default();
      items[3] = new module_11040.default(flag2);
      new module_11040.default(flag2);
      items[4] = new module_11057.default();
      new module_11057.default();
      items[5] = new module_11043.default();
      new module_11043.default();
      items[6] = new module_11044.default(flag);
      new module_11044.default(flag);
      items[7] = new module_11046.default(flag);
      new module_11046.default(flag);
      items[8] = new module_11047.default(flag);
      new module_11047.default(flag);
      items1 = [new module_11051.default()];
      new module_11051.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11042.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11063.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11062.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11064.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11051.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11065.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11048.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
