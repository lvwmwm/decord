// Module ID: 11204
// Function ID: 11205
// Name: hant
// Dependencies: [11094, 11101, 11103, 11136, 11205, 11207, 11208, 11209, 11210, 11211, 11212, 11214, 11215, 11216, 11217, 11218, 11219, 11220, 11221, 11134]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11204 (hant)
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11134 */;
import _mod11136 from "module_11136" /* 11136 */;
import _mod11205 from "module_11205" /* 11205 */;
import _mod11207 from "module_11207" /* 11207 */;
import _mod11208 from "module_11208" /* 11208 */;
import _mod11209 from "module_11209" /* 11209 */;
import _mod11210 from "module_11210" /* 11210 */;
import _mod11211 from "module_11211" /* 11211 */;
import _mod11212 from "module_11212" /* 11212 */;
import _mod11214 from "module_11214" /* 11214 */;
import _mod11215 from "module_11215" /* 11215 */;
import _mod11216 from "module_11216" /* 11216 */;
import _mod11217 from "module_11217" /* 11217 */;
import _mod11218 from "module_11218" /* 11218 */;
import _mod11219 from "module_11219" /* 11219 */;
import _mod11220 from "module_11220" /* 11220 */;
import _mod11221 from "module_11221" /* 11221 */;
import { Chrono } from "module_11094" /* 11094 */;

const require = globalThis.__r;
let hasOwnProperty;

const self = this;
function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11212.default(), , , , , , , , , ];
  new module_11212.default();
  items[1] = new module_11205.default();
  new module_11205.default();
  items[2] = new module_11215.default();
  new module_11215.default();
  items[3] = new module_11208.default();
  new module_11208.default();
  items[4] = new module_11217.default();
  new module_11217.default();
  items[5] = new module_11210.default();
  new module_11210.default();
  items[6] = new module_11216.default();
  new module_11216.default();
  items[7] = new module_11209.default();
  new module_11209.default();
  items[8] = new module_11214.default();
  new module_11214.default();
  items[9] = new module_11207.default();
  new module_11207.default();
  items1 = [new module_11218.default(), ];
  new module_11218.default();
  items1[1] = new module_11219.default();
  new module_11219.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11136.default));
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
  const _default = new module_11211.default();
  unshift(_default);
  return tmp;
}
const module_11136 = fn2(_mod11136);
const module_11205 = fn2(_mod11205);
const module_11207 = fn2(_mod11207);
const module_11208 = fn2(_mod11208);
const module_11209 = fn2(_mod11209);
const module_11210 = fn2(_mod11210);
const module_11211 = fn2(_mod11211);
const module_11212 = fn2(_mod11212);
const module_11214 = fn2(_mod11214);
const module_11215 = fn2(_mod11215);
const module_11216 = fn2(_mod11216);
const module_11217 = fn2(_mod11217);
const module_11218 = fn2(_mod11218);
const module_11219 = fn2(_mod11219);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11211.default();
let arr = unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11094").Chrono(createConfiguration());
const Chrono_export = require("module_11094").Chrono;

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
export const hant = fn(_mod11220);
export const hans = fn(_mod11221);
export const casual = chrono;
export const strict = chrono1;
