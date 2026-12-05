// Module ID: 11217
// Function ID: 11218
// Dependencies: [11218, 11220, 11221, 11222, 11223, 11224, 11225, 11145, 11152, 11154, 11226, 11227, 11191, 11185]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11217
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11185 */;
import _mod11191 from "module_11191" /* 11191 */;
import _mod11218 from "module_11218" /* 11218 */;
import _mod11220 from "module_11220" /* 11220 */;
import _mod11221 from "module_11221" /* 11221 */;
import _mod11222 from "module_11222" /* 11222 */;
import _mod11223 from "module_11223" /* 11223 */;
import _mod11224 from "module_11224" /* 11224 */;
import _mod11225 from "module_11225" /* 11225 */;
import _mod11226 from "module_11226" /* 11226 */;
import _mod11227 from "module_11227" /* 11227 */;
import { Chrono } from "module_11145" /* 11145 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11218.default(), , , , ];
  new module_11218.default();
  items[1] = new module_11222.default();
  new module_11222.default();
  items[2] = new module_11227.default();
  new module_11227.default();
  items[3] = new module_11223.default();
  new module_11223.default();
  items[4] = new module_11224.default();
  new module_11224.default();
  items1 = [new module_11226.default(), , ];
  new module_11226.default();
  items1[1] = new module_11225.default();
  new module_11225.default();
  items1[2] = new module_11220.default();
  new module_11220.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11191.default));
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
  const _default = new module_11221.default();
  unshift(_default);
  return tmp;
}
const module_11218 = fn(_mod11218);
const module_11220 = fn(_mod11220);
const module_11221 = fn(_mod11221);
const module_11222 = fn(_mod11222);
const module_11223 = fn(_mod11223);
const module_11224 = fn(_mod11224);
const module_11225 = fn(_mod11225);
const module_11226 = fn(_mod11226);
const module_11227 = fn(_mod11227);
const module_11191 = fn(_mod11191);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11221.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11145").Chrono(createConfiguration(true));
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
export const casual = chrono;
export const strict = chrono1;
