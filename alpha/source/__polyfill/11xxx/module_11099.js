// Module ID: 11099
// Function ID: 11100
// Dependencies: [11100, 11102, 11103, 11104, 11105, 11106, 11107, 11027, 11034, 11036, 11108, 11109, 11073, 11067]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11099
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11067 */;
import _mod11073 from "module_11073" /* 11073 */;
import _mod11100 from "module_11100" /* 11100 */;
import _mod11102 from "module_11102" /* 11102 */;
import _mod11103 from "module_11103" /* 11103 */;
import _mod11104 from "module_11104" /* 11104 */;
import _mod11105 from "module_11105" /* 11105 */;
import _mod11106 from "module_11106" /* 11106 */;
import _mod11107 from "module_11107" /* 11107 */;
import _mod11108 from "module_11108" /* 11108 */;
import _mod11109 from "module_11109" /* 11109 */;
import { Chrono } from "module_11027" /* 11027 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11100.default(), , , , ];
  new module_11100.default();
  items[1] = new module_11104.default();
  new module_11104.default();
  items[2] = new module_11109.default();
  new module_11109.default();
  items[3] = new module_11105.default();
  new module_11105.default();
  items[4] = new module_11106.default();
  new module_11106.default();
  items1 = [new module_11108.default(), , ];
  new module_11108.default();
  items1[1] = new module_11107.default();
  new module_11107.default();
  items1[2] = new module_11102.default();
  new module_11102.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11073.default));
  return result;
}
const fn = this && this.__importDefault || ((__esModule) => {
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
  const tmp = createConfiguration(false);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11103.default();
  unshift(_default);
  return tmp;
}
const module_11100 = fn(_mod11100);
const module_11102 = fn(_mod11102);
const module_11103 = fn(_mod11103);
const module_11104 = fn(_mod11104);
const module_11105 = fn(_mod11105);
const module_11106 = fn(_mod11106);
const module_11107 = fn(_mod11107);
const module_11108 = fn(_mod11108);
const module_11109 = fn(_mod11109);
const module_11073 = fn(_mod11073);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11103.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11027").Chrono(createConfiguration(true));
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
export const casual = chrono;
export const strict = chrono1;
