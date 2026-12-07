// Module ID: 11292
// Function ID: 11293
// Name: hant
// Dependencies: [11182, 11189, 11191, 11224, 11293, 11295, 11296, 11297, 11298, 11299, 11300, 11302, 11303, 11304, 11305, 11306, 11307, 11308, 11309, 11222]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11292 (hant)
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11222 */;
import _mod11224 from "module_11224" /* 11224 */;
import _mod11293 from "module_11293" /* 11293 */;
import _mod11295 from "module_11295" /* 11295 */;
import _mod11296 from "module_11296" /* 11296 */;
import _mod11297 from "module_11297" /* 11297 */;
import _mod11298 from "module_11298" /* 11298 */;
import _mod11299 from "module_11299" /* 11299 */;
import _mod11300 from "module_11300" /* 11300 */;
import _mod11302 from "module_11302" /* 11302 */;
import _mod11303 from "module_11303" /* 11303 */;
import _mod11304 from "module_11304" /* 11304 */;
import _mod11305 from "module_11305" /* 11305 */;
import _mod11306 from "module_11306" /* 11306 */;
import _mod11307 from "module_11307" /* 11307 */;
import _mod11308 from "module_11308" /* 11308 */;
import _mod11309 from "module_11309" /* 11309 */;
import { Chrono } from "module_11182" /* 11182 */;

const require = globalThis.__r;
let hasOwnProperty;

const self = this;
function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11300.default(), , , , , , , , , ];
  new module_11300.default();
  items[1] = new module_11293.default();
  new module_11293.default();
  items[2] = new module_11303.default();
  new module_11303.default();
  items[3] = new module_11296.default();
  new module_11296.default();
  items[4] = new module_11305.default();
  new module_11305.default();
  items[5] = new module_11298.default();
  new module_11298.default();
  items[6] = new module_11304.default();
  new module_11304.default();
  items[7] = new module_11297.default();
  new module_11297.default();
  items[8] = new module_11302.default();
  new module_11302.default();
  items[9] = new module_11295.default();
  new module_11295.default();
  items1 = [new module_11306.default(), ];
  new module_11306.default();
  items1[1] = new module_11307.default();
  new module_11307.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11224.default));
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
  const _default = new module_11299.default();
  unshift(_default);
  return tmp;
}
const module_11224 = fn2(_mod11224);
const module_11293 = fn2(_mod11293);
const module_11295 = fn2(_mod11295);
const module_11296 = fn2(_mod11296);
const module_11297 = fn2(_mod11297);
const module_11298 = fn2(_mod11298);
const module_11299 = fn2(_mod11299);
const module_11300 = fn2(_mod11300);
const module_11302 = fn2(_mod11302);
const module_11303 = fn2(_mod11303);
const module_11304 = fn2(_mod11304);
const module_11305 = fn2(_mod11305);
const module_11306 = fn2(_mod11306);
const module_11307 = fn2(_mod11307);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11299.default();
let arr = unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11182").Chrono(createConfiguration());
const Chrono_export = require("module_11182").Chrono;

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
export const hant = fn(_mod11308);
export const hans = fn(_mod11309);
export const casual = chrono;
export const strict = chrono1;
