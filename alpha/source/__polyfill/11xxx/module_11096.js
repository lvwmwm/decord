// Module ID: 11096
// Function ID: 11097
// Dependencies: [41, 42, 11097, 11107, 11108, 11109, 11110, 11111, 11112, 11114, 11115, 11116, 11119, 11122, 11124, 11125, 11127, 11128, 11129, 11130, 11131, 11132, 11133, 11134, 11135]

// Module 11096
import _mod11097 from "module_11097" /* 11097 */;
import _mod11107 from "module_11107" /* 11107 */;
import _mod11108 from "module_11108" /* 11108 */;
import _mod11109 from "module_11109" /* 11109 */;
import _mod11110 from "module_11110" /* 11110 */;
import _mod11111 from "module_11111" /* 11111 */;
import _mod11112 from "module_11112" /* 11112 */;
import _mod11114 from "module_11114" /* 11114 */;
import _mod11115 from "module_11115" /* 11115 */;
import _mod11116 from "module_11116" /* 11116 */;
import _mod11119 from "module_11119" /* 11119 */;
import _mod11122 from "module_11122" /* 11122 */;
import _mod11124 from "module_11124" /* 11124 */;
import _mod11125 from "module_11125" /* 11125 */;
import _mod11127 from "module_11127" /* 11127 */;
import _mod11128 from "module_11128" /* 11128 */;
import _mod11129 from "module_11129" /* 11129 */;
import _mod11130 from "module_11130" /* 11130 */;
import _mod11131 from "module_11131" /* 11131 */;
import _mod11132 from "module_11132" /* 11132 */;
import _mod11133 from "module_11133" /* 11133 */;
import _mod11134 from "module_11134" /* 11134 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11135 */;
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
const module_11097 = fn(_mod11097);
const module_11107 = fn(_mod11107);
const module_11108 = fn(_mod11108);
const module_11109 = fn(_mod11109);
const module_11110 = fn(_mod11110);
const module_11111 = fn(_mod11111);
const module_11112 = fn(_mod11112);
const module_11114 = fn(_mod11114);
const module_11115 = fn(_mod11115);
const module_11116 = fn(_mod11116);
const module_11119 = fn(_mod11119);
const module_11122 = fn(_mod11122);
const module_11124 = fn(_mod11124);
const module_11125 = fn(_mod11125);
const module_11127 = fn(_mod11127);
const module_11128 = fn(_mod11128);
const module_11129 = fn(_mod11129);
const module_11130 = fn(_mod11130);
const module_11131 = fn(_mod11131);
const module_11132 = fn(_mod11132);
const module_11133 = fn(_mod11133);
const module_11134 = fn(_mod11134);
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
    const _default = new module_11122.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11124.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11109.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11127.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11129.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11134.default();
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
      items = [new module_11128.default(flag2), , , , , , , , ];
      new module_11128.default(flag2);
      items[1] = new module_11097.default(flag);
      new module_11097.default(flag);
      items[2] = new module_11107.default();
      new module_11107.default();
      items[3] = new module_11108.default(flag2);
      new module_11108.default(flag2);
      items[4] = new module_11125.default();
      new module_11125.default();
      items[5] = new module_11111.default();
      new module_11111.default();
      items[6] = new module_11112.default(flag);
      new module_11112.default(flag);
      items[7] = new module_11114.default(flag);
      new module_11114.default(flag);
      items[8] = new module_11115.default(flag);
      new module_11115.default(flag);
      items1 = [new module_11119.default()];
      new module_11119.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11110.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11131.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11130.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11132.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11119.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11133.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11116.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
