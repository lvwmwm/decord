// Module ID: 11588
// Function ID: 11589
// Dependencies: [41, 42, 11589, 11599, 11600, 11601, 11602, 11603, 11604, 11606, 11607, 11608, 11611, 11614, 11616, 11617, 11619, 11620, 11621, 11622, 11623, 11624, 11625, 11626, 11627]

// Module 11588
import _mod11589 from "module_11589" /* 11589 */;
import _mod11599 from "module_11599" /* 11599 */;
import _mod11600 from "module_11600" /* 11600 */;
import _mod11601 from "module_11601" /* 11601 */;
import _mod11602 from "module_11602" /* 11602 */;
import _mod11603 from "module_11603" /* 11603 */;
import _mod11604 from "module_11604" /* 11604 */;
import _mod11606 from "module_11606" /* 11606 */;
import _mod11607 from "module_11607" /* 11607 */;
import _mod11608 from "module_11608" /* 11608 */;
import _mod11611 from "module_11611" /* 11611 */;
import _mod11614 from "module_11614" /* 11614 */;
import _mod11616 from "module_11616" /* 11616 */;
import _mod11617 from "module_11617" /* 11617 */;
import _mod11619 from "module_11619" /* 11619 */;
import _mod11620 from "module_11620" /* 11620 */;
import _mod11621 from "module_11621" /* 11621 */;
import _mod11622 from "module_11622" /* 11622 */;
import _mod11623 from "module_11623" /* 11623 */;
import _mod11624 from "module_11624" /* 11624 */;
import _mod11625 from "module_11625" /* 11625 */;
import _mod11626 from "module_11626" /* 11626 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11627 */;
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
const module_11589 = fn(_mod11589);
const module_11599 = fn(_mod11599);
const module_11600 = fn(_mod11600);
const module_11601 = fn(_mod11601);
const module_11602 = fn(_mod11602);
const module_11603 = fn(_mod11603);
const module_11604 = fn(_mod11604);
const module_11606 = fn(_mod11606);
const module_11607 = fn(_mod11607);
const module_11608 = fn(_mod11608);
const module_11611 = fn(_mod11611);
const module_11614 = fn(_mod11614);
const module_11616 = fn(_mod11616);
const module_11617 = fn(_mod11617);
const module_11619 = fn(_mod11619);
const module_11620 = fn(_mod11620);
const module_11621 = fn(_mod11621);
const module_11622 = fn(_mod11622);
const module_11623 = fn(_mod11623);
const module_11624 = fn(_mod11624);
const module_11625 = fn(_mod11625);
const module_11626 = fn(_mod11626);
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
    const _default = new module_11614.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11616.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11601.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11619.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11621.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11626.default();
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
      items = [new module_11620.default(flag2), , , , , , , , ];
      new module_11620.default(flag2);
      items[1] = new module_11589.default(flag);
      new module_11589.default(flag);
      items[2] = new module_11599.default();
      new module_11599.default();
      items[3] = new module_11600.default(flag2);
      new module_11600.default(flag2);
      items[4] = new module_11617.default();
      new module_11617.default();
      items[5] = new module_11603.default();
      new module_11603.default();
      items[6] = new module_11604.default(flag);
      new module_11604.default(flag);
      items[7] = new module_11606.default(flag);
      new module_11606.default(flag);
      items[8] = new module_11607.default(flag);
      new module_11607.default(flag);
      items1 = [new module_11611.default()];
      new module_11611.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11602.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11623.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11622.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11624.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11611.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11625.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11608.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
