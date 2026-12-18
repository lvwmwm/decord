// Module ID: 11391
// Function ID: 11392
// Dependencies: [41, 42, 11392, 11402, 11403, 11404, 11405, 11406, 11407, 11409, 11410, 11411, 11414, 11417, 11419, 11420, 11422, 11423, 11424, 11425, 11426, 11427, 11428, 11429, 11430]

// Module 11391
import _mod11392 from "module_11392" /* 11392 */;
import _mod11402 from "module_11402" /* 11402 */;
import _mod11403 from "module_11403" /* 11403 */;
import _mod11404 from "module_11404" /* 11404 */;
import _mod11405 from "module_11405" /* 11405 */;
import _mod11406 from "module_11406" /* 11406 */;
import _mod11407 from "module_11407" /* 11407 */;
import _mod11409 from "module_11409" /* 11409 */;
import _mod11410 from "module_11410" /* 11410 */;
import _mod11411 from "module_11411" /* 11411 */;
import _mod11414 from "module_11414" /* 11414 */;
import _mod11417 from "module_11417" /* 11417 */;
import _mod11419 from "module_11419" /* 11419 */;
import _mod11420 from "module_11420" /* 11420 */;
import _mod11422 from "module_11422" /* 11422 */;
import _mod11423 from "module_11423" /* 11423 */;
import _mod11424 from "module_11424" /* 11424 */;
import _mod11425 from "module_11425" /* 11425 */;
import _mod11426 from "module_11426" /* 11426 */;
import _mod11427 from "module_11427" /* 11427 */;
import _mod11428 from "module_11428" /* 11428 */;
import _mod11429 from "module_11429" /* 11429 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11430 */;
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
const module_11392 = fn(_mod11392);
const module_11402 = fn(_mod11402);
const module_11403 = fn(_mod11403);
const module_11404 = fn(_mod11404);
const module_11405 = fn(_mod11405);
const module_11406 = fn(_mod11406);
const module_11407 = fn(_mod11407);
const module_11409 = fn(_mod11409);
const module_11410 = fn(_mod11410);
const module_11411 = fn(_mod11411);
const module_11414 = fn(_mod11414);
const module_11417 = fn(_mod11417);
const module_11419 = fn(_mod11419);
const module_11420 = fn(_mod11420);
const module_11422 = fn(_mod11422);
const module_11423 = fn(_mod11423);
const module_11424 = fn(_mod11424);
const module_11425 = fn(_mod11425);
const module_11426 = fn(_mod11426);
const module_11427 = fn(_mod11427);
const module_11428 = fn(_mod11428);
const module_11429 = fn(_mod11429);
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
    const _default = new module_11417.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11419.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11404.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11422.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11424.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11429.default();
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
      items = [new module_11423.default(flag2), , , , , , , , ];
      new module_11423.default(flag2);
      items[1] = new module_11392.default(flag);
      new module_11392.default(flag);
      items[2] = new module_11402.default();
      new module_11402.default();
      items[3] = new module_11403.default(flag2);
      new module_11403.default(flag2);
      items[4] = new module_11420.default();
      new module_11420.default();
      items[5] = new module_11406.default();
      new module_11406.default();
      items[6] = new module_11407.default(flag);
      new module_11407.default(flag);
      items[7] = new module_11409.default(flag);
      new module_11409.default(flag);
      items[8] = new module_11410.default(flag);
      new module_11410.default(flag);
      items1 = [new module_11414.default()];
      new module_11414.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11405.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11426.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11425.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11427.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11414.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11428.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11411.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
