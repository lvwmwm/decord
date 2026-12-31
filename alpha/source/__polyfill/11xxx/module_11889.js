// Module ID: 11889
// Function ID: 11890
// Dependencies: [41, 42, 11890, 11900, 11901, 11902, 11903, 11904, 11905, 11907, 11908, 11909, 11912, 11915, 11917, 11918, 11920, 11921, 11922, 11923, 11924, 11925, 11926, 11927, 11928]

// Module 11889
import _mod11890 from "module_11890" /* 11890 */;
import _mod11900 from "module_11900" /* 11900 */;
import _mod11901 from "module_11901" /* 11901 */;
import _mod11902 from "module_11902" /* 11902 */;
import _mod11903 from "module_11903" /* 11903 */;
import _mod11904 from "module_11904" /* 11904 */;
import _mod11905 from "module_11905" /* 11905 */;
import _mod11907 from "module_11907" /* 11907 */;
import _mod11908 from "module_11908" /* 11908 */;
import _mod11909 from "module_11909" /* 11909 */;
import _mod11912 from "module_11912" /* 11912 */;
import _mod11915 from "module_11915" /* 11915 */;
import _mod11917 from "module_11917" /* 11917 */;
import _mod11918 from "module_11918" /* 11918 */;
import _mod11920 from "module_11920" /* 11920 */;
import _mod11921 from "module_11921" /* 11921 */;
import _mod11922 from "module_11922" /* 11922 */;
import _mod11923 from "module_11923" /* 11923 */;
import _mod11924 from "module_11924" /* 11924 */;
import _mod11925 from "module_11925" /* 11925 */;
import _mod11926 from "module_11926" /* 11926 */;
import _mod11927 from "module_11927" /* 11927 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11928 */;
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
const module_11890 = fn(_mod11890);
const module_11900 = fn(_mod11900);
const module_11901 = fn(_mod11901);
const module_11902 = fn(_mod11902);
const module_11903 = fn(_mod11903);
const module_11904 = fn(_mod11904);
const module_11905 = fn(_mod11905);
const module_11907 = fn(_mod11907);
const module_11908 = fn(_mod11908);
const module_11909 = fn(_mod11909);
const module_11912 = fn(_mod11912);
const module_11915 = fn(_mod11915);
const module_11917 = fn(_mod11917);
const module_11918 = fn(_mod11918);
const module_11920 = fn(_mod11920);
const module_11921 = fn(_mod11921);
const module_11922 = fn(_mod11922);
const module_11923 = fn(_mod11923);
const module_11924 = fn(_mod11924);
const module_11925 = fn(_mod11925);
const module_11926 = fn(_mod11926);
const module_11927 = fn(_mod11927);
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
    const _default = new module_11915.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11917.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11902.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11920.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11922.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11927.default();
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
      items = [new module_11921.default(flag2), , , , , , , , ];
      new module_11921.default(flag2);
      items[1] = new module_11890.default(flag);
      new module_11890.default(flag);
      items[2] = new module_11900.default();
      new module_11900.default();
      items[3] = new module_11901.default(flag2);
      new module_11901.default(flag2);
      items[4] = new module_11918.default();
      new module_11918.default();
      items[5] = new module_11904.default();
      new module_11904.default();
      items[6] = new module_11905.default(flag);
      new module_11905.default(flag);
      items[7] = new module_11907.default(flag);
      new module_11907.default(flag);
      items[8] = new module_11908.default(flag);
      new module_11908.default(flag);
      items1 = [new module_11912.default()];
      new module_11912.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11903.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11924.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11923.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11925.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11912.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11926.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11909.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
