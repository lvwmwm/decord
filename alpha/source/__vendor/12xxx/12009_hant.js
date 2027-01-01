// Module ID: 12009
// Function ID: 12010
// Name: hant
// Dependencies: [11899, 11906, 11908, 11941, 12010, 12012, 12013, 12014, 12015, 12016, 12017, 12019, 12020, 12021, 12022, 12023, 12024, 12025, 12026, 11939]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12009 (hant)
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11939 */;
import _mod11941 from "module_11941" /* 11941 */;
import _mod12010 from "module_12010" /* 12010 */;
import _mod12012 from "module_12012" /* 12012 */;
import _mod12013 from "module_12013" /* 12013 */;
import _mod12014 from "module_12014" /* 12014 */;
import _mod12015 from "module_12015" /* 12015 */;
import _mod12016 from "module_12016" /* 12016 */;
import _mod12017 from "module_12017" /* 12017 */;
import _mod12019 from "module_12019" /* 12019 */;
import _mod12020 from "module_12020" /* 12020 */;
import _mod12021 from "module_12021" /* 12021 */;
import _mod12022 from "module_12022" /* 12022 */;
import _mod12023 from "module_12023" /* 12023 */;
import _mod12024 from "module_12024" /* 12024 */;
import _mod12025 from "module_12025" /* 12025 */;
import _mod12026 from "module_12026" /* 12026 */;
import { Chrono } from "module_11899" /* 11899 */;

const require = globalThis.__r;
let hasOwnProperty;

const self = this;
function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_12017.default(), , , , , , , , , ];
  new module_12017.default();
  items[1] = new module_12010.default();
  new module_12010.default();
  items[2] = new module_12020.default();
  new module_12020.default();
  items[3] = new module_12013.default();
  new module_12013.default();
  items[4] = new module_12022.default();
  new module_12022.default();
  items[5] = new module_12015.default();
  new module_12015.default();
  items[6] = new module_12021.default();
  new module_12021.default();
  items[7] = new module_12014.default();
  new module_12014.default();
  items[8] = new module_12019.default();
  new module_12019.default();
  items[9] = new module_12012.default();
  new module_12012.default();
  items1 = [new module_12023.default(), ];
  new module_12023.default();
  items1[1] = new module_12024.default();
  new module_12024.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11941.default));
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
  const _default = new module_12016.default();
  unshift(_default);
  return tmp;
}
const module_11941 = fn2(_mod11941);
const module_12010 = fn2(_mod12010);
const module_12012 = fn2(_mod12012);
const module_12013 = fn2(_mod12013);
const module_12014 = fn2(_mod12014);
const module_12015 = fn2(_mod12015);
const module_12016 = fn2(_mod12016);
const module_12017 = fn2(_mod12017);
const module_12019 = fn2(_mod12019);
const module_12020 = fn2(_mod12020);
const module_12021 = fn2(_mod12021);
const module_12022 = fn2(_mod12022);
const module_12023 = fn2(_mod12023);
const module_12024 = fn2(_mod12024);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12016.default();
let arr = unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11899").Chrono(createConfiguration());
const Chrono_export = require("module_11899").Chrono;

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
export const hant = fn(_mod12025);
export const hans = fn(_mod12026);
export const casual = chrono;
export const strict = chrono1;
