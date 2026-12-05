// Module ID: 11146
// Function ID: 11147
// Dependencies: [41, 42, 11147, 11157, 11158, 11159, 11160, 11161, 11162, 11164, 11165, 11166, 11169, 11172, 11174, 11175, 11177, 11178, 11179, 11180, 11181, 11182, 11183, 11184, 11185]

// Module 11146
import _mod11147 from "module_11147" /* 11147 */;
import _mod11157 from "module_11157" /* 11157 */;
import _mod11158 from "module_11158" /* 11158 */;
import _mod11159 from "module_11159" /* 11159 */;
import _mod11160 from "module_11160" /* 11160 */;
import _mod11161 from "module_11161" /* 11161 */;
import _mod11162 from "module_11162" /* 11162 */;
import _mod11164 from "module_11164" /* 11164 */;
import _mod11165 from "module_11165" /* 11165 */;
import _mod11166 from "module_11166" /* 11166 */;
import _mod11169 from "module_11169" /* 11169 */;
import _mod11172 from "module_11172" /* 11172 */;
import _mod11174 from "module_11174" /* 11174 */;
import _mod11175 from "module_11175" /* 11175 */;
import _mod11177 from "module_11177" /* 11177 */;
import _mod11178 from "module_11178" /* 11178 */;
import _mod11179 from "module_11179" /* 11179 */;
import _mod11180 from "module_11180" /* 11180 */;
import _mod11181 from "module_11181" /* 11181 */;
import _mod11182 from "module_11182" /* 11182 */;
import _mod11183 from "module_11183" /* 11183 */;
import _mod11184 from "module_11184" /* 11184 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11185 */;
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
const module_11147 = fn(_mod11147);
const module_11157 = fn(_mod11157);
const module_11158 = fn(_mod11158);
const module_11159 = fn(_mod11159);
const module_11160 = fn(_mod11160);
const module_11161 = fn(_mod11161);
const module_11162 = fn(_mod11162);
const module_11164 = fn(_mod11164);
const module_11165 = fn(_mod11165);
const module_11166 = fn(_mod11166);
const module_11169 = fn(_mod11169);
const module_11172 = fn(_mod11172);
const module_11174 = fn(_mod11174);
const module_11175 = fn(_mod11175);
const module_11177 = fn(_mod11177);
const module_11178 = fn(_mod11178);
const module_11179 = fn(_mod11179);
const module_11180 = fn(_mod11180);
const module_11181 = fn(_mod11181);
const module_11182 = fn(_mod11182);
const module_11183 = fn(_mod11183);
const module_11184 = fn(_mod11184);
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
    const _default = new module_11172.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11174.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11159.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11177.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11179.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11184.default();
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
      items = [new module_11178.default(flag2), , , , , , , , ];
      new module_11178.default(flag2);
      items[1] = new module_11147.default(flag);
      new module_11147.default(flag);
      items[2] = new module_11157.default();
      new module_11157.default();
      items[3] = new module_11158.default(flag2);
      new module_11158.default(flag2);
      items[4] = new module_11175.default();
      new module_11175.default();
      items[5] = new module_11161.default();
      new module_11161.default();
      items[6] = new module_11162.default(flag);
      new module_11162.default(flag);
      items[7] = new module_11164.default(flag);
      new module_11164.default(flag);
      items[8] = new module_11165.default(flag);
      new module_11165.default(flag);
      items1 = [new module_11169.default()];
      new module_11169.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11160.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11181.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11180.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11182.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11169.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11183.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11166.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
