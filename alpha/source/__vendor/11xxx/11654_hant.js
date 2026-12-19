// Module ID: 11654
// Function ID: 11655
// Name: hant
// Dependencies: [11544, 11551, 11553, 11586, 11655, 11657, 11658, 11659, 11660, 11661, 11662, 11664, 11665, 11666, 11667, 11668, 11669, 11670, 11671, 11584]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11654 (hant)
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11584 */;
import _mod11586 from "module_11586" /* 11586 */;
import _mod11655 from "module_11655" /* 11655 */;
import _mod11657 from "module_11657" /* 11657 */;
import _mod11658 from "module_11658" /* 11658 */;
import _mod11659 from "module_11659" /* 11659 */;
import _mod11660 from "module_11660" /* 11660 */;
import _mod11661 from "module_11661" /* 11661 */;
import _mod11662 from "module_11662" /* 11662 */;
import _mod11664 from "module_11664" /* 11664 */;
import _mod11665 from "module_11665" /* 11665 */;
import _mod11666 from "module_11666" /* 11666 */;
import _mod11667 from "module_11667" /* 11667 */;
import _mod11668 from "module_11668" /* 11668 */;
import _mod11669 from "module_11669" /* 11669 */;
import _mod11670 from "module_11670" /* 11670 */;
import _mod11671 from "module_11671" /* 11671 */;
import { Chrono } from "module_11544" /* 11544 */;

const require = globalThis.__r;
let hasOwnProperty;

const self = this;
function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11662.default(), , , , , , , , , ];
  new module_11662.default();
  items[1] = new module_11655.default();
  new module_11655.default();
  items[2] = new module_11665.default();
  new module_11665.default();
  items[3] = new module_11658.default();
  new module_11658.default();
  items[4] = new module_11667.default();
  new module_11667.default();
  items[5] = new module_11660.default();
  new module_11660.default();
  items[6] = new module_11666.default();
  new module_11666.default();
  items[7] = new module_11659.default();
  new module_11659.default();
  items[8] = new module_11664.default();
  new module_11664.default();
  items[9] = new module_11657.default();
  new module_11657.default();
  items1 = [new module_11668.default(), ];
  new module_11668.default();
  items1[1] = new module_11669.default();
  new module_11669.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11586.default));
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
  const _default = new module_11661.default();
  unshift(_default);
  return tmp;
}
const module_11586 = fn2(_mod11586);
const module_11655 = fn2(_mod11655);
const module_11657 = fn2(_mod11657);
const module_11658 = fn2(_mod11658);
const module_11659 = fn2(_mod11659);
const module_11660 = fn2(_mod11660);
const module_11661 = fn2(_mod11661);
const module_11662 = fn2(_mod11662);
const module_11664 = fn2(_mod11664);
const module_11665 = fn2(_mod11665);
const module_11666 = fn2(_mod11666);
const module_11667 = fn2(_mod11667);
const module_11668 = fn2(_mod11668);
const module_11669 = fn2(_mod11669);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11661.default();
let arr = unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11544").Chrono(createConfiguration());
const Chrono_export = require("module_11544").Chrono;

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
export const hant = fn(_mod11670);
export const hans = fn(_mod11671);
export const casual = chrono;
export const strict = chrono1;
