// Module ID: 11900
// Function ID: 11901
// Dependencies: [41, 42, 11901, 11911, 11912, 11913, 11914, 11915, 11916, 11918, 11919, 11920, 11923, 11926, 11928, 11929, 11931, 11932, 11933, 11934, 11935, 11936, 11937, 11938, 11939]

// Module 11900
import _mod11901 from "module_11901" /* 11901 */;
import _mod11911 from "module_11911" /* 11911 */;
import _mod11912 from "module_11912" /* 11912 */;
import _mod11913 from "module_11913" /* 11913 */;
import _mod11914 from "module_11914" /* 11914 */;
import _mod11915 from "module_11915" /* 11915 */;
import _mod11916 from "module_11916" /* 11916 */;
import _mod11918 from "module_11918" /* 11918 */;
import _mod11919 from "module_11919" /* 11919 */;
import _mod11920 from "module_11920" /* 11920 */;
import _mod11923 from "module_11923" /* 11923 */;
import _mod11926 from "module_11926" /* 11926 */;
import _mod11928 from "module_11928" /* 11928 */;
import _mod11929 from "module_11929" /* 11929 */;
import _mod11931 from "module_11931" /* 11931 */;
import _mod11932 from "module_11932" /* 11932 */;
import _mod11933 from "module_11933" /* 11933 */;
import _mod11934 from "module_11934" /* 11934 */;
import _mod11935 from "module_11935" /* 11935 */;
import _mod11936 from "module_11936" /* 11936 */;
import _mod11937 from "module_11937" /* 11937 */;
import _mod11938 from "module_11938" /* 11938 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11939 */;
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
const module_11901 = fn(_mod11901);
const module_11911 = fn(_mod11911);
const module_11912 = fn(_mod11912);
const module_11913 = fn(_mod11913);
const module_11914 = fn(_mod11914);
const module_11915 = fn(_mod11915);
const module_11916 = fn(_mod11916);
const module_11918 = fn(_mod11918);
const module_11919 = fn(_mod11919);
const module_11920 = fn(_mod11920);
const module_11923 = fn(_mod11923);
const module_11926 = fn(_mod11926);
const module_11928 = fn(_mod11928);
const module_11929 = fn(_mod11929);
const module_11931 = fn(_mod11931);
const module_11932 = fn(_mod11932);
const module_11933 = fn(_mod11933);
const module_11934 = fn(_mod11934);
const module_11935 = fn(_mod11935);
const module_11936 = fn(_mod11936);
const module_11937 = fn(_mod11937);
const module_11938 = fn(_mod11938);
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
    const _default = new module_11926.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11928.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11913.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11931.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11933.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11938.default();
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
      items = [new module_11932.default(flag2), , , , , , , , ];
      new module_11932.default(flag2);
      items[1] = new module_11901.default(flag);
      new module_11901.default(flag);
      items[2] = new module_11911.default();
      new module_11911.default();
      items[3] = new module_11912.default(flag2);
      new module_11912.default(flag2);
      items[4] = new module_11929.default();
      new module_11929.default();
      items[5] = new module_11915.default();
      new module_11915.default();
      items[6] = new module_11916.default(flag);
      new module_11916.default(flag);
      items[7] = new module_11918.default(flag);
      new module_11918.default(flag);
      items[8] = new module_11919.default(flag);
      new module_11919.default(flag);
      items1 = [new module_11923.default()];
      new module_11923.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11914.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11935.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11934.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11936.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11923.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11937.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11920.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
