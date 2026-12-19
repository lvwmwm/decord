// Module ID: 11545
// Function ID: 11546
// Dependencies: [41, 42, 11546, 11556, 11557, 11558, 11559, 11560, 11561, 11563, 11564, 11565, 11568, 11571, 11573, 11574, 11576, 11577, 11578, 11579, 11580, 11581, 11582, 11583, 11584]

// Module 11545
import _mod11546 from "module_11546" /* 11546 */;
import _mod11556 from "module_11556" /* 11556 */;
import _mod11557 from "module_11557" /* 11557 */;
import _mod11558 from "module_11558" /* 11558 */;
import _mod11559 from "module_11559" /* 11559 */;
import _mod11560 from "module_11560" /* 11560 */;
import _mod11561 from "module_11561" /* 11561 */;
import _mod11563 from "module_11563" /* 11563 */;
import _mod11564 from "module_11564" /* 11564 */;
import _mod11565 from "module_11565" /* 11565 */;
import _mod11568 from "module_11568" /* 11568 */;
import _mod11571 from "module_11571" /* 11571 */;
import _mod11573 from "module_11573" /* 11573 */;
import _mod11574 from "module_11574" /* 11574 */;
import _mod11576 from "module_11576" /* 11576 */;
import _mod11577 from "module_11577" /* 11577 */;
import _mod11578 from "module_11578" /* 11578 */;
import _mod11579 from "module_11579" /* 11579 */;
import _mod11580 from "module_11580" /* 11580 */;
import _mod11581 from "module_11581" /* 11581 */;
import _mod11582 from "module_11582" /* 11582 */;
import _mod11583 from "module_11583" /* 11583 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11584 */;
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
const module_11546 = fn(_mod11546);
const module_11556 = fn(_mod11556);
const module_11557 = fn(_mod11557);
const module_11558 = fn(_mod11558);
const module_11559 = fn(_mod11559);
const module_11560 = fn(_mod11560);
const module_11561 = fn(_mod11561);
const module_11563 = fn(_mod11563);
const module_11564 = fn(_mod11564);
const module_11565 = fn(_mod11565);
const module_11568 = fn(_mod11568);
const module_11571 = fn(_mod11571);
const module_11573 = fn(_mod11573);
const module_11574 = fn(_mod11574);
const module_11576 = fn(_mod11576);
const module_11577 = fn(_mod11577);
const module_11578 = fn(_mod11578);
const module_11579 = fn(_mod11579);
const module_11580 = fn(_mod11580);
const module_11581 = fn(_mod11581);
const module_11582 = fn(_mod11582);
const module_11583 = fn(_mod11583);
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
    const _default = new module_11571.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11573.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11558.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11576.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11578.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11583.default();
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
      items = [new module_11577.default(flag2), , , , , , , , ];
      new module_11577.default(flag2);
      items[1] = new module_11546.default(flag);
      new module_11546.default(flag);
      items[2] = new module_11556.default();
      new module_11556.default();
      items[3] = new module_11557.default(flag2);
      new module_11557.default(flag2);
      items[4] = new module_11574.default();
      new module_11574.default();
      items[5] = new module_11560.default();
      new module_11560.default();
      items[6] = new module_11561.default(flag);
      new module_11561.default(flag);
      items[7] = new module_11563.default(flag);
      new module_11563.default(flag);
      items[8] = new module_11564.default(flag);
      new module_11564.default(flag);
      items1 = [new module_11568.default()];
      new module_11568.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11559.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11580.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11579.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11581.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11568.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11582.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11565.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
