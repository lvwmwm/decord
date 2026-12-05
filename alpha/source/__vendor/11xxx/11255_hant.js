// Module ID: 11255
// Function ID: 11256
// Name: hant
// Dependencies: [11145, 11152, 11154, 11187, 11256, 11258, 11259, 11260, 11261, 11262, 11263, 11265, 11266, 11267, 11268, 11269, 11270, 11271, 11272, 11185]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11255 (hant)
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11185 */;
import _mod11187 from "module_11187" /* 11187 */;
import _mod11256 from "module_11256" /* 11256 */;
import _mod11258 from "module_11258" /* 11258 */;
import _mod11259 from "module_11259" /* 11259 */;
import _mod11260 from "module_11260" /* 11260 */;
import _mod11261 from "module_11261" /* 11261 */;
import _mod11262 from "module_11262" /* 11262 */;
import _mod11263 from "module_11263" /* 11263 */;
import _mod11265 from "module_11265" /* 11265 */;
import _mod11266 from "module_11266" /* 11266 */;
import _mod11267 from "module_11267" /* 11267 */;
import _mod11268 from "module_11268" /* 11268 */;
import _mod11269 from "module_11269" /* 11269 */;
import _mod11270 from "module_11270" /* 11270 */;
import _mod11271 from "module_11271" /* 11271 */;
import _mod11272 from "module_11272" /* 11272 */;
import { Chrono } from "module_11145" /* 11145 */;

const require = globalThis.__r;
let hasOwnProperty;

const self = this;
function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11263.default(), , , , , , , , , ];
  new module_11263.default();
  items[1] = new module_11256.default();
  new module_11256.default();
  items[2] = new module_11266.default();
  new module_11266.default();
  items[3] = new module_11259.default();
  new module_11259.default();
  items[4] = new module_11268.default();
  new module_11268.default();
  items[5] = new module_11261.default();
  new module_11261.default();
  items[6] = new module_11267.default();
  new module_11267.default();
  items[7] = new module_11260.default();
  new module_11260.default();
  items[8] = new module_11265.default();
  new module_11265.default();
  items[9] = new module_11258.default();
  new module_11258.default();
  items1 = [new module_11269.default(), ];
  new module_11269.default();
  items1[1] = new module_11270.default();
  new module_11270.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11187.default));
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
  const _default = new module_11262.default();
  unshift(_default);
  return tmp;
}
const module_11187 = fn2(_mod11187);
const module_11256 = fn2(_mod11256);
const module_11258 = fn2(_mod11258);
const module_11259 = fn2(_mod11259);
const module_11260 = fn2(_mod11260);
const module_11261 = fn2(_mod11261);
const module_11262 = fn2(_mod11262);
const module_11263 = fn2(_mod11263);
const module_11265 = fn2(_mod11265);
const module_11266 = fn2(_mod11266);
const module_11267 = fn2(_mod11267);
const module_11268 = fn2(_mod11268);
const module_11269 = fn2(_mod11269);
const module_11270 = fn2(_mod11270);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11262.default();
let arr = unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11145").Chrono(createConfiguration());
const Chrono_export = require("module_11145").Chrono;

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
export const hant = fn(_mod11271);
export const hans = fn(_mod11272);
export const casual = chrono;
export const strict = chrono1;
