// Module ID: 11302
// Function ID: 11303
// Name: hant
// Dependencies: [11192, 11199, 11201, 11234, 11303, 11305, 11306, 11307, 11308, 11309, 11310, 11312, 11313, 11314, 11315, 11316, 11317, 11318, 11319, 11232]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11302 (hant)
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11232 */;
import _mod11234 from "module_11234" /* 11234 */;
import _mod11303 from "module_11303" /* 11303 */;
import _mod11305 from "module_11305" /* 11305 */;
import _mod11306 from "module_11306" /* 11306 */;
import _mod11307 from "module_11307" /* 11307 */;
import _mod11308 from "module_11308" /* 11308 */;
import _mod11309 from "module_11309" /* 11309 */;
import _mod11310 from "module_11310" /* 11310 */;
import _mod11312 from "module_11312" /* 11312 */;
import _mod11313 from "module_11313" /* 11313 */;
import _mod11314 from "module_11314" /* 11314 */;
import _mod11315 from "module_11315" /* 11315 */;
import _mod11316 from "module_11316" /* 11316 */;
import _mod11317 from "module_11317" /* 11317 */;
import _mod11318 from "module_11318" /* 11318 */;
import _mod11319 from "module_11319" /* 11319 */;
import { Chrono } from "module_11192" /* 11192 */;

const require = globalThis.__r;
let hasOwnProperty;

const self = this;
function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11310.default(), , , , , , , , , ];
  new module_11310.default();
  items[1] = new module_11303.default();
  new module_11303.default();
  items[2] = new module_11313.default();
  new module_11313.default();
  items[3] = new module_11306.default();
  new module_11306.default();
  items[4] = new module_11315.default();
  new module_11315.default();
  items[5] = new module_11308.default();
  new module_11308.default();
  items[6] = new module_11314.default();
  new module_11314.default();
  items[7] = new module_11307.default();
  new module_11307.default();
  items[8] = new module_11312.default();
  new module_11312.default();
  items[9] = new module_11305.default();
  new module_11305.default();
  items1 = [new module_11316.default(), ];
  new module_11316.default();
  items1[1] = new module_11317.default();
  new module_11317.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11234.default));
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
  const _default = new module_11309.default();
  unshift(_default);
  return tmp;
}
const module_11234 = fn2(_mod11234);
const module_11303 = fn2(_mod11303);
const module_11305 = fn2(_mod11305);
const module_11306 = fn2(_mod11306);
const module_11307 = fn2(_mod11307);
const module_11308 = fn2(_mod11308);
const module_11309 = fn2(_mod11309);
const module_11310 = fn2(_mod11310);
const module_11312 = fn2(_mod11312);
const module_11313 = fn2(_mod11313);
const module_11314 = fn2(_mod11314);
const module_11315 = fn2(_mod11315);
const module_11316 = fn2(_mod11316);
const module_11317 = fn2(_mod11317);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11309.default();
let arr = unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11192").Chrono(createConfiguration());
const Chrono_export = require("module_11192").Chrono;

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
export const hant = fn(_mod11318);
export const hans = fn(_mod11319);
export const casual = chrono;
export const strict = chrono1;
