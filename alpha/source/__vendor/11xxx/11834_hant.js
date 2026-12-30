// Module ID: 11834
// Function ID: 11835
// Name: hant
// Dependencies: [11724, 11731, 11733, 11766, 11835, 11837, 11838, 11839, 11840, 11841, 11842, 11844, 11845, 11846, 11847, 11848, 11849, 11850, 11851, 11764]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11834 (hant)
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11764 */;
import _mod11766 from "module_11766" /* 11766 */;
import _mod11835 from "module_11835" /* 11835 */;
import _mod11837 from "module_11837" /* 11837 */;
import _mod11838 from "module_11838" /* 11838 */;
import _mod11839 from "module_11839" /* 11839 */;
import _mod11840 from "module_11840" /* 11840 */;
import _mod11841 from "module_11841" /* 11841 */;
import _mod11842 from "module_11842" /* 11842 */;
import _mod11844 from "module_11844" /* 11844 */;
import _mod11845 from "module_11845" /* 11845 */;
import _mod11846 from "module_11846" /* 11846 */;
import _mod11847 from "module_11847" /* 11847 */;
import _mod11848 from "module_11848" /* 11848 */;
import _mod11849 from "module_11849" /* 11849 */;
import _mod11850 from "module_11850" /* 11850 */;
import _mod11851 from "module_11851" /* 11851 */;
import { Chrono } from "module_11724" /* 11724 */;

const require = globalThis.__r;
let hasOwnProperty;

const self = this;
function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11842.default(), , , , , , , , , ];
  new module_11842.default();
  items[1] = new module_11835.default();
  new module_11835.default();
  items[2] = new module_11845.default();
  new module_11845.default();
  items[3] = new module_11838.default();
  new module_11838.default();
  items[4] = new module_11847.default();
  new module_11847.default();
  items[5] = new module_11840.default();
  new module_11840.default();
  items[6] = new module_11846.default();
  new module_11846.default();
  items[7] = new module_11839.default();
  new module_11839.default();
  items[8] = new module_11844.default();
  new module_11844.default();
  items[9] = new module_11837.default();
  new module_11837.default();
  items1 = [new module_11848.default(), ];
  new module_11848.default();
  items1[1] = new module_11849.default();
  new module_11849.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11766.default));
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
  const _default = new module_11841.default();
  unshift(_default);
  return tmp;
}
const module_11766 = fn2(_mod11766);
const module_11835 = fn2(_mod11835);
const module_11837 = fn2(_mod11837);
const module_11838 = fn2(_mod11838);
const module_11839 = fn2(_mod11839);
const module_11840 = fn2(_mod11840);
const module_11841 = fn2(_mod11841);
const module_11842 = fn2(_mod11842);
const module_11844 = fn2(_mod11844);
const module_11845 = fn2(_mod11845);
const module_11846 = fn2(_mod11846);
const module_11847 = fn2(_mod11847);
const module_11848 = fn2(_mod11848);
const module_11849 = fn2(_mod11849);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11841.default();
let arr = unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11724").Chrono(createConfiguration());
const Chrono_export = require("module_11724").Chrono;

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
export const hant = fn(_mod11850);
export const hans = fn(_mod11851);
export const casual = chrono;
export const strict = chrono1;
