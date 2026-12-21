// Module ID: 11697
// Function ID: 11698
// Name: hant
// Dependencies: [11587, 11594, 11596, 11629, 11698, 11700, 11701, 11702, 11703, 11704, 11705, 11707, 11708, 11709, 11710, 11711, 11712, 11713, 11714, 11627]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11697 (hant)
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11627 */;
import _mod11629 from "module_11629" /* 11629 */;
import _mod11698 from "module_11698" /* 11698 */;
import _mod11700 from "module_11700" /* 11700 */;
import _mod11701 from "module_11701" /* 11701 */;
import _mod11702 from "module_11702" /* 11702 */;
import _mod11703 from "module_11703" /* 11703 */;
import _mod11704 from "module_11704" /* 11704 */;
import _mod11705 from "module_11705" /* 11705 */;
import _mod11707 from "module_11707" /* 11707 */;
import _mod11708 from "module_11708" /* 11708 */;
import _mod11709 from "module_11709" /* 11709 */;
import _mod11710 from "module_11710" /* 11710 */;
import _mod11711 from "module_11711" /* 11711 */;
import _mod11712 from "module_11712" /* 11712 */;
import _mod11713 from "module_11713" /* 11713 */;
import _mod11714 from "module_11714" /* 11714 */;
import { Chrono } from "module_11587" /* 11587 */;

const require = globalThis.__r;
let hasOwnProperty;

const self = this;
function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11705.default(), , , , , , , , , ];
  new module_11705.default();
  items[1] = new module_11698.default();
  new module_11698.default();
  items[2] = new module_11708.default();
  new module_11708.default();
  items[3] = new module_11701.default();
  new module_11701.default();
  items[4] = new module_11710.default();
  new module_11710.default();
  items[5] = new module_11703.default();
  new module_11703.default();
  items[6] = new module_11709.default();
  new module_11709.default();
  items[7] = new module_11702.default();
  new module_11702.default();
  items[8] = new module_11707.default();
  new module_11707.default();
  items[9] = new module_11700.default();
  new module_11700.default();
  items1 = [new module_11711.default(), ];
  new module_11711.default();
  items1[1] = new module_11712.default();
  new module_11712.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11629.default));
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
  const _default = new module_11704.default();
  unshift(_default);
  return tmp;
}
const module_11629 = fn2(_mod11629);
const module_11698 = fn2(_mod11698);
const module_11700 = fn2(_mod11700);
const module_11701 = fn2(_mod11701);
const module_11702 = fn2(_mod11702);
const module_11703 = fn2(_mod11703);
const module_11704 = fn2(_mod11704);
const module_11705 = fn2(_mod11705);
const module_11707 = fn2(_mod11707);
const module_11708 = fn2(_mod11708);
const module_11709 = fn2(_mod11709);
const module_11710 = fn2(_mod11710);
const module_11711 = fn2(_mod11711);
const module_11712 = fn2(_mod11712);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11704.default();
let arr = unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11587").Chrono(createConfiguration());
const Chrono_export = require("module_11587").Chrono;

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
export const hant = fn(_mod11713);
export const hans = fn(_mod11714);
export const casual = chrono;
export const strict = chrono1;
