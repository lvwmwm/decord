// Module ID: 10935
// Function ID: 10936
// Dependencies: [41, 42, 10936, 10946, 10947, 10948, 10949, 10950, 10951, 10953, 10954, 10955, 10958, 10961, 10963, 10964, 10966, 10967, 10968, 10969, 10970, 10971, 10972, 10973, 10974]

// Module 10935
import _mod10936 from "module_10936" /* 10936 */;
import _mod10946 from "module_10946" /* 10946 */;
import _mod10947 from "module_10947" /* 10947 */;
import _mod10948 from "module_10948" /* 10948 */;
import _mod10949 from "module_10949" /* 10949 */;
import _mod10950 from "module_10950" /* 10950 */;
import _mod10951 from "module_10951" /* 10951 */;
import _mod10953 from "module_10953" /* 10953 */;
import _mod10954 from "module_10954" /* 10954 */;
import _mod10955 from "module_10955" /* 10955 */;
import _mod10958 from "module_10958" /* 10958 */;
import _mod10961 from "module_10961" /* 10961 */;
import _mod10963 from "module_10963" /* 10963 */;
import _mod10964 from "module_10964" /* 10964 */;
import _mod10966 from "module_10966" /* 10966 */;
import _mod10967 from "module_10967" /* 10967 */;
import _mod10968 from "module_10968" /* 10968 */;
import _mod10969 from "module_10969" /* 10969 */;
import _mod10970 from "module_10970" /* 10970 */;
import _mod10971 from "module_10971" /* 10971 */;
import _mod10972 from "module_10972" /* 10972 */;
import _mod10973 from "module_10973" /* 10973 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10974 */;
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
const module_10936 = fn(_mod10936);
const module_10946 = fn(_mod10946);
const module_10947 = fn(_mod10947);
const module_10948 = fn(_mod10948);
const module_10949 = fn(_mod10949);
const module_10950 = fn(_mod10950);
const module_10951 = fn(_mod10951);
const module_10953 = fn(_mod10953);
const module_10954 = fn(_mod10954);
const module_10955 = fn(_mod10955);
const module_10958 = fn(_mod10958);
const module_10961 = fn(_mod10961);
const module_10963 = fn(_mod10963);
const module_10964 = fn(_mod10964);
const module_10966 = fn(_mod10966);
const module_10967 = fn(_mod10967);
const module_10968 = fn(_mod10968);
const module_10969 = fn(_mod10969);
const module_10970 = fn(_mod10970);
const module_10971 = fn(_mod10971);
const module_10972 = fn(_mod10972);
const module_10973 = fn(_mod10973);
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
    const _default = new module_10961.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_10963.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_10948.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_10966.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_10968.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_10973.default();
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
      items = [new module_10967.default(flag2), , , , , , , , ];
      new module_10967.default(flag2);
      items[1] = new module_10936.default(flag);
      new module_10936.default(flag);
      items[2] = new module_10946.default();
      new module_10946.default();
      items[3] = new module_10947.default(flag2);
      new module_10947.default(flag2);
      items[4] = new module_10964.default();
      new module_10964.default();
      items[5] = new module_10950.default();
      new module_10950.default();
      items[6] = new module_10951.default(flag);
      new module_10951.default(flag);
      items[7] = new module_10953.default(flag);
      new module_10953.default(flag);
      items[8] = new module_10954.default(flag);
      new module_10954.default(flag);
      items1 = [new module_10958.default()];
      new module_10958.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_10949.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_10970.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_10969.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_10971.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_10958.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_10972.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_10955.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
