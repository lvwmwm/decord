// Module ID: 11725
// Function ID: 11726
// Dependencies: [41, 42, 11726, 11736, 11737, 11738, 11739, 11740, 11741, 11743, 11744, 11745, 11748, 11751, 11753, 11754, 11756, 11757, 11758, 11759, 11760, 11761, 11762, 11763, 11764]

// Module 11725
import _mod11726 from "module_11726" /* 11726 */;
import _mod11736 from "module_11736" /* 11736 */;
import _mod11737 from "module_11737" /* 11737 */;
import _mod11738 from "module_11738" /* 11738 */;
import _mod11739 from "module_11739" /* 11739 */;
import _mod11740 from "module_11740" /* 11740 */;
import _mod11741 from "module_11741" /* 11741 */;
import _mod11743 from "module_11743" /* 11743 */;
import _mod11744 from "module_11744" /* 11744 */;
import _mod11745 from "module_11745" /* 11745 */;
import _mod11748 from "module_11748" /* 11748 */;
import _mod11751 from "module_11751" /* 11751 */;
import _mod11753 from "module_11753" /* 11753 */;
import _mod11754 from "module_11754" /* 11754 */;
import _mod11756 from "module_11756" /* 11756 */;
import _mod11757 from "module_11757" /* 11757 */;
import _mod11758 from "module_11758" /* 11758 */;
import _mod11759 from "module_11759" /* 11759 */;
import _mod11760 from "module_11760" /* 11760 */;
import _mod11761 from "module_11761" /* 11761 */;
import _mod11762 from "module_11762" /* 11762 */;
import _mod11763 from "module_11763" /* 11763 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11764 */;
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
const module_11726 = fn(_mod11726);
const module_11736 = fn(_mod11736);
const module_11737 = fn(_mod11737);
const module_11738 = fn(_mod11738);
const module_11739 = fn(_mod11739);
const module_11740 = fn(_mod11740);
const module_11741 = fn(_mod11741);
const module_11743 = fn(_mod11743);
const module_11744 = fn(_mod11744);
const module_11745 = fn(_mod11745);
const module_11748 = fn(_mod11748);
const module_11751 = fn(_mod11751);
const module_11753 = fn(_mod11753);
const module_11754 = fn(_mod11754);
const module_11756 = fn(_mod11756);
const module_11757 = fn(_mod11757);
const module_11758 = fn(_mod11758);
const module_11759 = fn(_mod11759);
const module_11760 = fn(_mod11760);
const module_11761 = fn(_mod11761);
const module_11762 = fn(_mod11762);
const module_11763 = fn(_mod11763);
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
    const _default = new module_11751.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11753.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11738.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11756.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11758.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11763.default();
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
      items = [new module_11757.default(flag2), , , , , , , , ];
      new module_11757.default(flag2);
      items[1] = new module_11726.default(flag);
      new module_11726.default(flag);
      items[2] = new module_11736.default();
      new module_11736.default();
      items[3] = new module_11737.default(flag2);
      new module_11737.default(flag2);
      items[4] = new module_11754.default();
      new module_11754.default();
      items[5] = new module_11740.default();
      new module_11740.default();
      items[6] = new module_11741.default(flag);
      new module_11741.default(flag);
      items[7] = new module_11743.default(flag);
      new module_11743.default(flag);
      items[8] = new module_11744.default(flag);
      new module_11744.default(flag);
      items1 = [new module_11748.default()];
      new module_11748.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11739.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11760.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11759.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11761.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11748.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11762.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11745.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
