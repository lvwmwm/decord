// Module ID: 11816
// Function ID: 11817
// Name: hant
// Dependencies: [11706, 11713, 11715, 11748, 11817, 11819, 11820, 11821, 11822, 11823, 11824, 11826, 11827, 11828, 11829, 11830, 11831, 11832, 11833, 11746]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11816 (hant)
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11746 */;
import _mod11748 from "module_11748" /* 11748 */;
import _mod11817 from "module_11817" /* 11817 */;
import _mod11819 from "module_11819" /* 11819 */;
import _mod11820 from "module_11820" /* 11820 */;
import _mod11821 from "module_11821" /* 11821 */;
import _mod11822 from "module_11822" /* 11822 */;
import _mod11823 from "module_11823" /* 11823 */;
import _mod11824 from "module_11824" /* 11824 */;
import _mod11826 from "module_11826" /* 11826 */;
import _mod11827 from "module_11827" /* 11827 */;
import _mod11828 from "module_11828" /* 11828 */;
import _mod11829 from "module_11829" /* 11829 */;
import _mod11830 from "module_11830" /* 11830 */;
import _mod11831 from "module_11831" /* 11831 */;
import _mod11832 from "module_11832" /* 11832 */;
import _mod11833 from "module_11833" /* 11833 */;
import { Chrono } from "module_11706" /* 11706 */;

const require = globalThis.__r;
let hasOwnProperty;

const self = this;
function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11824.default(), , , , , , , , , ];
  new module_11824.default();
  items[1] = new module_11817.default();
  new module_11817.default();
  items[2] = new module_11827.default();
  new module_11827.default();
  items[3] = new module_11820.default();
  new module_11820.default();
  items[4] = new module_11829.default();
  new module_11829.default();
  items[5] = new module_11822.default();
  new module_11822.default();
  items[6] = new module_11828.default();
  new module_11828.default();
  items[7] = new module_11821.default();
  new module_11821.default();
  items[8] = new module_11826.default();
  new module_11826.default();
  items[9] = new module_11819.default();
  new module_11819.default();
  items1 = [new module_11830.default(), ];
  new module_11830.default();
  items1[1] = new module_11831.default();
  new module_11831.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11748.default));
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
  const _default = new module_11823.default();
  unshift(_default);
  return tmp;
}
const module_11748 = fn2(_mod11748);
const module_11817 = fn2(_mod11817);
const module_11819 = fn2(_mod11819);
const module_11820 = fn2(_mod11820);
const module_11821 = fn2(_mod11821);
const module_11822 = fn2(_mod11822);
const module_11823 = fn2(_mod11823);
const module_11824 = fn2(_mod11824);
const module_11826 = fn2(_mod11826);
const module_11827 = fn2(_mod11827);
const module_11828 = fn2(_mod11828);
const module_11829 = fn2(_mod11829);
const module_11830 = fn2(_mod11830);
const module_11831 = fn2(_mod11831);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11823.default();
let arr = unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11706").Chrono(createConfiguration());
const Chrono_export = require("module_11706").Chrono;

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
export const hant = fn(_mod11832);
export const hans = fn(_mod11833);
export const casual = chrono;
export const strict = chrono1;
