// Module ID: 11095
// Function ID: 11096
// Dependencies: [41, 42, 11096, 11106, 11107, 11108, 11109, 11110, 11111, 11113, 11114, 11115, 11118, 11121, 11123, 11124, 11126, 11127, 11128, 11129, 11130, 11131, 11132, 11133, 11134]

// Module 11095
import _mod11096 from "module_11096" /* 11096 */;
import _mod11106 from "module_11106" /* 11106 */;
import _mod11107 from "module_11107" /* 11107 */;
import _mod11108 from "module_11108" /* 11108 */;
import _mod11109 from "module_11109" /* 11109 */;
import _mod11110 from "module_11110" /* 11110 */;
import _mod11111 from "module_11111" /* 11111 */;
import _mod11113 from "module_11113" /* 11113 */;
import _mod11114 from "module_11114" /* 11114 */;
import _mod11115 from "module_11115" /* 11115 */;
import _mod11118 from "module_11118" /* 11118 */;
import _mod11121 from "module_11121" /* 11121 */;
import _mod11123 from "module_11123" /* 11123 */;
import _mod11124 from "module_11124" /* 11124 */;
import _mod11126 from "module_11126" /* 11126 */;
import _mod11127 from "module_11127" /* 11127 */;
import _mod11128 from "module_11128" /* 11128 */;
import _mod11129 from "module_11129" /* 11129 */;
import _mod11130 from "module_11130" /* 11130 */;
import _mod11131 from "module_11131" /* 11131 */;
import _mod11132 from "module_11132" /* 11132 */;
import _mod11133 from "module_11133" /* 11133 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11134 */;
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
const module_11096 = fn(_mod11096);
const module_11106 = fn(_mod11106);
const module_11107 = fn(_mod11107);
const module_11108 = fn(_mod11108);
const module_11109 = fn(_mod11109);
const module_11110 = fn(_mod11110);
const module_11111 = fn(_mod11111);
const module_11113 = fn(_mod11113);
const module_11114 = fn(_mod11114);
const module_11115 = fn(_mod11115);
const module_11118 = fn(_mod11118);
const module_11121 = fn(_mod11121);
const module_11123 = fn(_mod11123);
const module_11124 = fn(_mod11124);
const module_11126 = fn(_mod11126);
const module_11127 = fn(_mod11127);
const module_11128 = fn(_mod11128);
const module_11129 = fn(_mod11129);
const module_11130 = fn(_mod11130);
const module_11131 = fn(_mod11131);
const module_11132 = fn(_mod11132);
const module_11133 = fn(_mod11133);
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
    const _default = new module_11121.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11123.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11108.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11126.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11128.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11133.default();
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
      items = [new module_11127.default(flag2), , , , , , , , ];
      new module_11127.default(flag2);
      items[1] = new module_11096.default(flag);
      new module_11096.default(flag);
      items[2] = new module_11106.default();
      new module_11106.default();
      items[3] = new module_11107.default(flag2);
      new module_11107.default(flag2);
      items[4] = new module_11124.default();
      new module_11124.default();
      items[5] = new module_11110.default();
      new module_11110.default();
      items[6] = new module_11111.default(flag);
      new module_11111.default(flag);
      items[7] = new module_11113.default(flag);
      new module_11113.default(flag);
      items[8] = new module_11114.default(flag);
      new module_11114.default(flag);
      items1 = [new module_11118.default()];
      new module_11118.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11109.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11130.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11129.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11131.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11118.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11132.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11115.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
