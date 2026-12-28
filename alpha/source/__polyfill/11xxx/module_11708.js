// Module ID: 11708
// Function ID: 11709
// Dependencies: [41, 42, 11709, 11719, 11720, 11721, 11722, 11723, 11724, 11726, 11727, 11728, 11731, 11734, 11736, 11737, 11739, 11740, 11741, 11742, 11743, 11744, 11745, 11746, 11747]

// Module 11708
import _mod11709 from "module_11709" /* 11709 */;
import _mod11719 from "module_11719" /* 11719 */;
import _mod11720 from "module_11720" /* 11720 */;
import _mod11721 from "module_11721" /* 11721 */;
import _mod11722 from "module_11722" /* 11722 */;
import _mod11723 from "module_11723" /* 11723 */;
import _mod11724 from "module_11724" /* 11724 */;
import _mod11726 from "module_11726" /* 11726 */;
import _mod11727 from "module_11727" /* 11727 */;
import _mod11728 from "module_11728" /* 11728 */;
import _mod11731 from "module_11731" /* 11731 */;
import _mod11734 from "module_11734" /* 11734 */;
import _mod11736 from "module_11736" /* 11736 */;
import _mod11737 from "module_11737" /* 11737 */;
import _mod11739 from "module_11739" /* 11739 */;
import _mod11740 from "module_11740" /* 11740 */;
import _mod11741 from "module_11741" /* 11741 */;
import _mod11742 from "module_11742" /* 11742 */;
import _mod11743 from "module_11743" /* 11743 */;
import _mod11744 from "module_11744" /* 11744 */;
import _mod11745 from "module_11745" /* 11745 */;
import _mod11746 from "module_11746" /* 11746 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11747 */;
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
const module_11709 = fn(_mod11709);
const module_11719 = fn(_mod11719);
const module_11720 = fn(_mod11720);
const module_11721 = fn(_mod11721);
const module_11722 = fn(_mod11722);
const module_11723 = fn(_mod11723);
const module_11724 = fn(_mod11724);
const module_11726 = fn(_mod11726);
const module_11727 = fn(_mod11727);
const module_11728 = fn(_mod11728);
const module_11731 = fn(_mod11731);
const module_11734 = fn(_mod11734);
const module_11736 = fn(_mod11736);
const module_11737 = fn(_mod11737);
const module_11739 = fn(_mod11739);
const module_11740 = fn(_mod11740);
const module_11741 = fn(_mod11741);
const module_11742 = fn(_mod11742);
const module_11743 = fn(_mod11743);
const module_11744 = fn(_mod11744);
const module_11745 = fn(_mod11745);
const module_11746 = fn(_mod11746);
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
    const _default = new module_11734.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11736.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11721.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11739.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11741.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11746.default();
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
      items = [new module_11740.default(flag2), , , , , , , , ];
      new module_11740.default(flag2);
      items[1] = new module_11709.default(flag);
      new module_11709.default(flag);
      items[2] = new module_11719.default();
      new module_11719.default();
      items[3] = new module_11720.default(flag2);
      new module_11720.default(flag2);
      items[4] = new module_11737.default();
      new module_11737.default();
      items[5] = new module_11723.default();
      new module_11723.default();
      items[6] = new module_11724.default(flag);
      new module_11724.default(flag);
      items[7] = new module_11726.default(flag);
      new module_11726.default(flag);
      items[8] = new module_11727.default(flag);
      new module_11727.default(flag);
      items1 = [new module_11731.default()];
      new module_11731.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11722.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11743.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11742.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11744.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11731.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11745.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11728.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
