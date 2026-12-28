// Module ID: 11817
// Function ID: 11818
// Name: hant
// Dependencies: [11707, 11714, 11716, 11749, 11818, 11820, 11821, 11822, 11823, 11824, 11825, 11827, 11828, 11829, 11830, 11831, 11832, 11833, 11834, 11747]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11817 (hant)
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11747 */;
import _mod11749 from "module_11749" /* 11749 */;
import _mod11818 from "module_11818" /* 11818 */;
import _mod11820 from "module_11820" /* 11820 */;
import _mod11821 from "module_11821" /* 11821 */;
import _mod11822 from "module_11822" /* 11822 */;
import _mod11823 from "module_11823" /* 11823 */;
import _mod11824 from "module_11824" /* 11824 */;
import _mod11825 from "module_11825" /* 11825 */;
import _mod11827 from "module_11827" /* 11827 */;
import _mod11828 from "module_11828" /* 11828 */;
import _mod11829 from "module_11829" /* 11829 */;
import _mod11830 from "module_11830" /* 11830 */;
import _mod11831 from "module_11831" /* 11831 */;
import _mod11832 from "module_11832" /* 11832 */;
import _mod11833 from "module_11833" /* 11833 */;
import _mod11834 from "module_11834" /* 11834 */;
import { Chrono } from "module_11707" /* 11707 */;

const require = globalThis.__r;
let hasOwnProperty;

const self = this;
function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11825.default(), , , , , , , , , ];
  new module_11825.default();
  items[1] = new module_11818.default();
  new module_11818.default();
  items[2] = new module_11828.default();
  new module_11828.default();
  items[3] = new module_11821.default();
  new module_11821.default();
  items[4] = new module_11830.default();
  new module_11830.default();
  items[5] = new module_11823.default();
  new module_11823.default();
  items[6] = new module_11829.default();
  new module_11829.default();
  items[7] = new module_11822.default();
  new module_11822.default();
  items[8] = new module_11827.default();
  new module_11827.default();
  items[9] = new module_11820.default();
  new module_11820.default();
  items1 = [new module_11831.default(), ];
  new module_11831.default();
  items1[1] = new module_11832.default();
  new module_11832.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11749.default));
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
  const _default = new module_11824.default();
  unshift(_default);
  return tmp;
}
const module_11749 = fn2(_mod11749);
const module_11818 = fn2(_mod11818);
const module_11820 = fn2(_mod11820);
const module_11821 = fn2(_mod11821);
const module_11822 = fn2(_mod11822);
const module_11823 = fn2(_mod11823);
const module_11824 = fn2(_mod11824);
const module_11825 = fn2(_mod11825);
const module_11827 = fn2(_mod11827);
const module_11828 = fn2(_mod11828);
const module_11829 = fn2(_mod11829);
const module_11830 = fn2(_mod11830);
const module_11831 = fn2(_mod11831);
const module_11832 = fn2(_mod11832);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11824.default();
let arr = unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11707").Chrono(createConfiguration());
const Chrono_export = require("module_11707").Chrono;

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
export const hant = fn(_mod11833);
export const hans = fn(_mod11834);
export const casual = chrono;
export const strict = chrono1;
