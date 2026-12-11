// Module ID: 11371
// Function ID: 11372
// Name: hant
// Dependencies: [11261, 11268, 11270, 11303, 11372, 11374, 11375, 11376, 11377, 11378, 11379, 11381, 11382, 11383, 11384, 11385, 11386, 11387, 11388, 11301]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11371 (hant)
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11301 */;
import _mod11303 from "module_11303" /* 11303 */;
import _mod11372 from "module_11372" /* 11372 */;
import _mod11374 from "module_11374" /* 11374 */;
import _mod11375 from "module_11375" /* 11375 */;
import _mod11376 from "module_11376" /* 11376 */;
import _mod11377 from "module_11377" /* 11377 */;
import _mod11378 from "module_11378" /* 11378 */;
import _mod11379 from "module_11379" /* 11379 */;
import _mod11381 from "module_11381" /* 11381 */;
import _mod11382 from "module_11382" /* 11382 */;
import _mod11383 from "module_11383" /* 11383 */;
import _mod11384 from "module_11384" /* 11384 */;
import _mod11385 from "module_11385" /* 11385 */;
import _mod11386 from "module_11386" /* 11386 */;
import _mod11387 from "module_11387" /* 11387 */;
import _mod11388 from "module_11388" /* 11388 */;
import { Chrono } from "module_11261" /* 11261 */;

const require = globalThis.__r;
let hasOwnProperty;

const self = this;
function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11379.default(), , , , , , , , , ];
  new module_11379.default();
  items[1] = new module_11372.default();
  new module_11372.default();
  items[2] = new module_11382.default();
  new module_11382.default();
  items[3] = new module_11375.default();
  new module_11375.default();
  items[4] = new module_11384.default();
  new module_11384.default();
  items[5] = new module_11377.default();
  new module_11377.default();
  items[6] = new module_11383.default();
  new module_11383.default();
  items[7] = new module_11376.default();
  new module_11376.default();
  items[8] = new module_11381.default();
  new module_11381.default();
  items[9] = new module_11374.default();
  new module_11374.default();
  items1 = [new module_11385.default(), ];
  new module_11385.default();
  items1[1] = new module_11386.default();
  new module_11386.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11303.default));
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
  const _default = new module_11378.default();
  unshift(_default);
  return tmp;
}
const module_11303 = fn2(_mod11303);
const module_11372 = fn2(_mod11372);
const module_11374 = fn2(_mod11374);
const module_11375 = fn2(_mod11375);
const module_11376 = fn2(_mod11376);
const module_11377 = fn2(_mod11377);
const module_11378 = fn2(_mod11378);
const module_11379 = fn2(_mod11379);
const module_11381 = fn2(_mod11381);
const module_11382 = fn2(_mod11382);
const module_11383 = fn2(_mod11383);
const module_11384 = fn2(_mod11384);
const module_11385 = fn2(_mod11385);
const module_11386 = fn2(_mod11386);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11378.default();
let arr = unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11261").Chrono(createConfiguration());
const Chrono_export = require("module_11261").Chrono;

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
export const hant = fn(_mod11387);
export const hans = fn(_mod11388);
export const casual = chrono;
export const strict = chrono1;
