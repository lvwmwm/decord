// Module ID: 11704
// Function ID: 11705
// Dependencies: [41, 42, 11705, 11715, 11716, 11717, 11718, 11719, 11720, 11722, 11723, 11724, 11727, 11730, 11732, 11733, 11735, 11736, 11737, 11738, 11739, 11740, 11741, 11742, 11743]

// Module 11704
import _mod11705 from "module_11705" /* 11705 */;
import _mod11715 from "module_11715" /* 11715 */;
import _mod11716 from "module_11716" /* 11716 */;
import _mod11717 from "module_11717" /* 11717 */;
import _mod11718 from "module_11718" /* 11718 */;
import _mod11719 from "module_11719" /* 11719 */;
import _mod11720 from "module_11720" /* 11720 */;
import _mod11722 from "module_11722" /* 11722 */;
import _mod11723 from "module_11723" /* 11723 */;
import _mod11724 from "module_11724" /* 11724 */;
import _mod11727 from "module_11727" /* 11727 */;
import _mod11730 from "module_11730" /* 11730 */;
import _mod11732 from "module_11732" /* 11732 */;
import _mod11733 from "module_11733" /* 11733 */;
import _mod11735 from "module_11735" /* 11735 */;
import _mod11736 from "module_11736" /* 11736 */;
import _mod11737 from "module_11737" /* 11737 */;
import _mod11738 from "module_11738" /* 11738 */;
import _mod11739 from "module_11739" /* 11739 */;
import _mod11740 from "module_11740" /* 11740 */;
import _mod11741 from "module_11741" /* 11741 */;
import _mod11742 from "module_11742" /* 11742 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11743 */;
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
const module_11705 = fn(_mod11705);
const module_11715 = fn(_mod11715);
const module_11716 = fn(_mod11716);
const module_11717 = fn(_mod11717);
const module_11718 = fn(_mod11718);
const module_11719 = fn(_mod11719);
const module_11720 = fn(_mod11720);
const module_11722 = fn(_mod11722);
const module_11723 = fn(_mod11723);
const module_11724 = fn(_mod11724);
const module_11727 = fn(_mod11727);
const module_11730 = fn(_mod11730);
const module_11732 = fn(_mod11732);
const module_11733 = fn(_mod11733);
const module_11735 = fn(_mod11735);
const module_11736 = fn(_mod11736);
const module_11737 = fn(_mod11737);
const module_11738 = fn(_mod11738);
const module_11739 = fn(_mod11739);
const module_11740 = fn(_mod11740);
const module_11741 = fn(_mod11741);
const module_11742 = fn(_mod11742);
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
    const _default = new module_11730.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11732.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11717.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11735.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11737.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11742.default();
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
      items = [new module_11736.default(flag2), , , , , , , , ];
      new module_11736.default(flag2);
      items[1] = new module_11705.default(flag);
      new module_11705.default(flag);
      items[2] = new module_11715.default();
      new module_11715.default();
      items[3] = new module_11716.default(flag2);
      new module_11716.default(flag2);
      items[4] = new module_11733.default();
      new module_11733.default();
      items[5] = new module_11719.default();
      new module_11719.default();
      items[6] = new module_11720.default(flag);
      new module_11720.default(flag);
      items[7] = new module_11722.default(flag);
      new module_11722.default(flag);
      items[8] = new module_11723.default(flag);
      new module_11723.default(flag);
      items1 = [new module_11727.default()];
      new module_11727.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11718.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11739.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11738.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11740.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11727.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11741.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11724.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
