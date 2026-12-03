// Module ID: 11137
// Function ID: 11138
// Name: hant
// Dependencies: [11027, 11034, 11036, 11069, 11138, 11140, 11141, 11142, 11143, 11144, 11145, 11147, 11148, 11149, 11150, 11151, 11152, 11153, 11154, 11067]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11137 (hant)
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11067 */;
import _mod11069 from "module_11069" /* 11069 */;
import _mod11138 from "module_11138" /* 11138 */;
import _mod11140 from "module_11140" /* 11140 */;
import _mod11141 from "module_11141" /* 11141 */;
import _mod11142 from "module_11142" /* 11142 */;
import _mod11143 from "module_11143" /* 11143 */;
import _mod11144 from "module_11144" /* 11144 */;
import _mod11145 from "module_11145" /* 11145 */;
import _mod11147 from "module_11147" /* 11147 */;
import _mod11148 from "module_11148" /* 11148 */;
import _mod11149 from "module_11149" /* 11149 */;
import _mod11150 from "module_11150" /* 11150 */;
import _mod11151 from "module_11151" /* 11151 */;
import _mod11152 from "module_11152" /* 11152 */;
import _mod11153 from "module_11153" /* 11153 */;
import _mod11154 from "module_11154" /* 11154 */;
import { Chrono } from "module_11027" /* 11027 */;

const require = globalThis.__r;
let hasOwnProperty;

const self = this;
function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11145.default(), , , , , , , , , ];
  new module_11145.default();
  items[1] = new module_11138.default();
  new module_11138.default();
  items[2] = new module_11148.default();
  new module_11148.default();
  items[3] = new module_11141.default();
  new module_11141.default();
  items[4] = new module_11150.default();
  new module_11150.default();
  items[5] = new module_11143.default();
  new module_11143.default();
  items[6] = new module_11149.default();
  new module_11149.default();
  items[7] = new module_11142.default();
  new module_11142.default();
  items[8] = new module_11147.default();
  new module_11147.default();
  items[9] = new module_11140.default();
  new module_11140.default();
  items1 = [new module_11151.default(), ];
  new module_11151.default();
  items1[1] = new module_11152.default();
  new module_11152.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11069.default));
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
  const _default = new module_11144.default();
  unshift(_default);
  return tmp;
}
const module_11069 = fn2(_mod11069);
const module_11138 = fn2(_mod11138);
const module_11140 = fn2(_mod11140);
const module_11141 = fn2(_mod11141);
const module_11142 = fn2(_mod11142);
const module_11143 = fn2(_mod11143);
const module_11144 = fn2(_mod11144);
const module_11145 = fn2(_mod11145);
const module_11147 = fn2(_mod11147);
const module_11148 = fn2(_mod11148);
const module_11149 = fn2(_mod11149);
const module_11150 = fn2(_mod11150);
const module_11151 = fn2(_mod11151);
const module_11152 = fn2(_mod11152);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11144.default();
let arr = unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11027").Chrono(createConfiguration());
const Chrono_export = require("module_11027").Chrono;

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
export const hant = fn(_mod11153);
export const hans = fn(_mod11154);
export const casual = chrono;
export const strict = chrono1;
