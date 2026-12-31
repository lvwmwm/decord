// Module ID: 11998
// Function ID: 11999
// Name: hant
// Dependencies: [11888, 11895, 11897, 11930, 11999, 12001, 12002, 12003, 12004, 12005, 12006, 12008, 12009, 12010, 12011, 12012, 12013, 12014, 12015, 11928]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11998 (hant)
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11928 */;
import _mod11930 from "module_11930" /* 11930 */;
import _mod11999 from "module_11999" /* 11999 */;
import _mod12001 from "module_12001" /* 12001 */;
import _mod12002 from "module_12002" /* 12002 */;
import _mod12003 from "module_12003" /* 12003 */;
import _mod12004 from "module_12004" /* 12004 */;
import _mod12005 from "module_12005" /* 12005 */;
import _mod12006 from "module_12006" /* 12006 */;
import _mod12008 from "module_12008" /* 12008 */;
import _mod12009 from "module_12009" /* 12009 */;
import _mod12010 from "module_12010" /* 12010 */;
import _mod12011 from "module_12011" /* 12011 */;
import _mod12012 from "module_12012" /* 12012 */;
import _mod12013 from "module_12013" /* 12013 */;
import _mod12014 from "module_12014" /* 12014 */;
import _mod12015 from "module_12015" /* 12015 */;
import { Chrono } from "module_11888" /* 11888 */;

const require = globalThis.__r;
let hasOwnProperty;

const self = this;
function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_12006.default(), , , , , , , , , ];
  new module_12006.default();
  items[1] = new module_11999.default();
  new module_11999.default();
  items[2] = new module_12009.default();
  new module_12009.default();
  items[3] = new module_12002.default();
  new module_12002.default();
  items[4] = new module_12011.default();
  new module_12011.default();
  items[5] = new module_12004.default();
  new module_12004.default();
  items[6] = new module_12010.default();
  new module_12010.default();
  items[7] = new module_12003.default();
  new module_12003.default();
  items[8] = new module_12008.default();
  new module_12008.default();
  items[9] = new module_12001.default();
  new module_12001.default();
  items1 = [new module_12012.default(), ];
  new module_12012.default();
  items1[1] = new module_12013.default();
  new module_12013.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11930.default));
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
  const _default = new module_12005.default();
  unshift(_default);
  return tmp;
}
const module_11930 = fn2(_mod11930);
const module_11999 = fn2(_mod11999);
const module_12001 = fn2(_mod12001);
const module_12002 = fn2(_mod12002);
const module_12003 = fn2(_mod12003);
const module_12004 = fn2(_mod12004);
const module_12005 = fn2(_mod12005);
const module_12006 = fn2(_mod12006);
const module_12008 = fn2(_mod12008);
const module_12009 = fn2(_mod12009);
const module_12010 = fn2(_mod12010);
const module_12011 = fn2(_mod12011);
const module_12012 = fn2(_mod12012);
const module_12013 = fn2(_mod12013);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12005.default();
let arr = unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11888").Chrono(createConfiguration());
const Chrono_export = require("module_11888").Chrono;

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
export const hant = fn(_mod12014);
export const hans = fn(_mod12015);
export const casual = chrono;
export const strict = chrono1;
