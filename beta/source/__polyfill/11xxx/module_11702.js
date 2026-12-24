// Module ID: 11702
// Function ID: 11703
// Dependencies: [41, 42, 11703, 11713, 11714, 11715, 11716, 11717, 11718, 11720, 11721, 11722, 11725, 11728, 11730, 11731, 11733, 11734, 11735, 11736, 11737, 11738, 11739, 11740, 11741]

// Module 11702
import _mod11703 from "module_11703" /* 11703 */;
import _mod11713 from "module_11713" /* 11713 */;
import _mod11714 from "module_11714" /* 11714 */;
import _mod11715 from "module_11715" /* 11715 */;
import _mod11716 from "module_11716" /* 11716 */;
import _mod11717 from "module_11717" /* 11717 */;
import _mod11718 from "module_11718" /* 11718 */;
import _mod11720 from "module_11720" /* 11720 */;
import _mod11721 from "module_11721" /* 11721 */;
import _mod11722 from "module_11722" /* 11722 */;
import _mod11725 from "module_11725" /* 11725 */;
import _mod11728 from "module_11728" /* 11728 */;
import _mod11730 from "module_11730" /* 11730 */;
import _mod11731 from "module_11731" /* 11731 */;
import _mod11733 from "module_11733" /* 11733 */;
import _mod11734 from "module_11734" /* 11734 */;
import _mod11735 from "module_11735" /* 11735 */;
import _mod11736 from "module_11736" /* 11736 */;
import _mod11737 from "module_11737" /* 11737 */;
import _mod11738 from "module_11738" /* 11738 */;
import _mod11739 from "module_11739" /* 11739 */;
import _mod11740 from "module_11740" /* 11740 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11741 */;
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
const module_11703 = fn(_mod11703);
const module_11713 = fn(_mod11713);
const module_11714 = fn(_mod11714);
const module_11715 = fn(_mod11715);
const module_11716 = fn(_mod11716);
const module_11717 = fn(_mod11717);
const module_11718 = fn(_mod11718);
const module_11720 = fn(_mod11720);
const module_11721 = fn(_mod11721);
const module_11722 = fn(_mod11722);
const module_11725 = fn(_mod11725);
const module_11728 = fn(_mod11728);
const module_11730 = fn(_mod11730);
const module_11731 = fn(_mod11731);
const module_11733 = fn(_mod11733);
const module_11734 = fn(_mod11734);
const module_11735 = fn(_mod11735);
const module_11736 = fn(_mod11736);
const module_11737 = fn(_mod11737);
const module_11738 = fn(_mod11738);
const module_11739 = fn(_mod11739);
const module_11740 = fn(_mod11740);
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
    const _default = new module_11728.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11730.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11715.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11733.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11735.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11740.default();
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
      items = [new module_11734.default(flag2), , , , , , , , ];
      new module_11734.default(flag2);
      items[1] = new module_11703.default(flag);
      new module_11703.default(flag);
      items[2] = new module_11713.default();
      new module_11713.default();
      items[3] = new module_11714.default(flag2);
      new module_11714.default(flag2);
      items[4] = new module_11731.default();
      new module_11731.default();
      items[5] = new module_11717.default();
      new module_11717.default();
      items[6] = new module_11718.default(flag);
      new module_11718.default(flag);
      items[7] = new module_11720.default(flag);
      new module_11720.default(flag);
      items[8] = new module_11721.default(flag);
      new module_11721.default(flag);
      items1 = [new module_11725.default()];
      new module_11725.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11716.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11737.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11736.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11738.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11725.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11739.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11722.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
