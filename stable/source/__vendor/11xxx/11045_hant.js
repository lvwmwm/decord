// Module ID: 11045
// Function ID: 11046
// Name: hant
// Dependencies: [10935, 10942, 10944, 10977, 11046, 11048, 11049, 11050, 11051, 11052, 11053, 11055, 11056, 11057, 11058, 11059, 11060, 11061, 11062, 10975]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11045 (hant)
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10975 */;
import _mod10977 from "module_10977" /* 10977 */;
import _mod11046 from "module_11046" /* 11046 */;
import _mod11048 from "module_11048" /* 11048 */;
import _mod11049 from "module_11049" /* 11049 */;
import _mod11050 from "module_11050" /* 11050 */;
import _mod11051 from "module_11051" /* 11051 */;
import _mod11052 from "module_11052" /* 11052 */;
import _mod11053 from "module_11053" /* 11053 */;
import _mod11055 from "module_11055" /* 11055 */;
import _mod11056 from "module_11056" /* 11056 */;
import _mod11057 from "module_11057" /* 11057 */;
import _mod11058 from "module_11058" /* 11058 */;
import _mod11059 from "module_11059" /* 11059 */;
import _mod11060 from "module_11060" /* 11060 */;
import _mod11061 from "module_11061" /* 11061 */;
import _mod11062 from "module_11062" /* 11062 */;
import { Chrono } from "module_10935" /* 10935 */;

const require = globalThis.__r;
let hasOwnProperty;

const self = this;
function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11053.default(), , , , , , , , , ];
  new module_11053.default();
  items[1] = new module_11046.default();
  new module_11046.default();
  items[2] = new module_11056.default();
  new module_11056.default();
  items[3] = new module_11049.default();
  new module_11049.default();
  items[4] = new module_11058.default();
  new module_11058.default();
  items[5] = new module_11051.default();
  new module_11051.default();
  items[6] = new module_11057.default();
  new module_11057.default();
  items[7] = new module_11050.default();
  new module_11050.default();
  items[8] = new module_11055.default();
  new module_11055.default();
  items[9] = new module_11048.default();
  new module_11048.default();
  items1 = [new module_11059.default(), ];
  new module_11059.default();
  items1[1] = new module_11060.default();
  new module_11060.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_10977.default));
  return result;
}
let tmp = this && self.__createBinding;
if (!tmp) {
  let tmp2 = globalThis;
  let _Object = Object;
  tmp = Object.create ? ((arg0, __esModule, arg2, arg3) => {
    function get() {
      return __esModule[closure_1];
    }
    let closure_0 = __esModule;
    let closure_1 = arg2;
    let tmp = arg3;
    if (undefined === arg3) {
      tmp = arg2;
    }
    let ownPropertyDescriptor = Object.getOwnPropertyDescriptor(__esModule, arg2);
    let tmp3 = ownPropertyDescriptor;
    if (tmp3) {
      let tmp4;
      if ("get" in ownPropertyDescriptor) {
        tmp4 = !__esModule.__esModule;
      } else {
        tmp4 = ownPropertyDescriptor.writable || ownPropertyDescriptor.configurable;
      }
      tmp3 = !tmp4;
    }
    if (!tmp3) {
      ownPropertyDescriptor = { enumerable: true, get };
      const obj = { enumerable: true, get };
    }
    Object.defineProperty(arg0, tmp, ownPropertyDescriptor);
  }) : ((arg0, arg1, arg2, arg3) => {
    let tmp = arg3;
    if (undefined === arg3) {
      tmp = arg2;
    }
    arg0[tmp] = arg1[arg2];
  });
}
let closure_4 = tmp;
let tmp3 = self && self.__setModuleDefault;
if (!tmp3) {
  let tmp4 = globalThis;
  const _Object2 = Object;
  tmp3 = Object.create ? ((arg0, value) => {
    const obj = { enumerable: true, value };
    Object.defineProperty(arg0, "default", obj);
  }) : ((arg0, arg1) => {
    arg0.default = arg1;
  });
}
let closure_5 = tmp3;
let fn = self && self.__importStar;
if (!fn) {
  fn = function t(arg0) {
    fn = Object.getOwnPropertyNames || ((obj) => {
      const items = [];
      for (const key10005 in obj) {
        let _Object = Object;
        hasOwnProperty = Object.prototype.hasOwnProperty;
        if (!hasOwnProperty.call(obj, key10005)) {
          continue;
        } else {
          items[items.length] = key10005;
          continue;
        }
        continue;
      }
      return items;
    });
    return fn(arg0);
  };
  fn = (__esModule) => {
    const tmp = __esModule;
    if (tmp) {
      if (__esModule.__esModule) {
        return __esModule;
      }
    }
    const obj = {};
    if (null != __esModule) {
      let num;
      const arr = fn(__esModule);
      for (let num = 0; num < arr.length; num = num + 1) {
        if ("default" !== arr[num]) {
          let tmp5 = closure_4(obj, __esModule, arr[num]);
        }
      }
    }
    closure_5(obj, __esModule);
    return obj;
  };
}
const fn2 = self && self.__importDefault || ((__esModule) => {
  let tmp2;
  const tmp = __esModule;
  if (!tmp) {
    tmp2 = { default: __esModule };
    const obj = { default: __esModule };
  } else {
    tmp2 = __esModule;
  }
  return tmp2;
});
function createCasualConfiguration() {
  const tmp = createConfiguration();
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11052.default();
  unshift(_default);
  return tmp;
}
const module_10977 = fn2(_mod10977);
const module_11046 = fn2(_mod11046);
const module_11048 = fn2(_mod11048);
const module_11049 = fn2(_mod11049);
const module_11050 = fn2(_mod11050);
const module_11051 = fn2(_mod11051);
const module_11052 = fn2(_mod11052);
const module_11053 = fn2(_mod11053);
const module_11055 = fn2(_mod11055);
const module_11056 = fn2(_mod11056);
const module_11057 = fn2(_mod11057);
const module_11058 = fn2(_mod11058);
const module_11059 = fn2(_mod11059);
const module_11060 = fn2(_mod11060);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11052.default();
let arr = unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_10935").Chrono(createConfiguration());
const Chrono_export = require("module_10935").Chrono;

export function parse(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parse(arg0, arg1, arg2);
}
export function parseDate(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parseDate(arg0, arg1, arg2);
}
export { createCasualConfiguration };
export { createConfiguration };
export { Chrono_export as Chrono };
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const hant = fn(_mod11061);
export const hans = fn(_mod11062);
export const casual = chrono;
export const strict = chrono1;
