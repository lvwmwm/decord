// Module ID: 11283
// Function ID: 11284
// Dependencies: [11284, 11286, 11287, 11288, 11289, 11290, 11291, 11211, 11218, 11220, 11292, 11293, 11257, 11251]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11283
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11251 */;
import _mod11257 from "module_11257" /* 11257 */;
import _mod11284 from "module_11284" /* 11284 */;
import _mod11286 from "module_11286" /* 11286 */;
import _mod11287 from "module_11287" /* 11287 */;
import _mod11288 from "module_11288" /* 11288 */;
import _mod11289 from "module_11289" /* 11289 */;
import _mod11290 from "module_11290" /* 11290 */;
import _mod11291 from "module_11291" /* 11291 */;
import _mod11292 from "module_11292" /* 11292 */;
import _mod11293 from "module_11293" /* 11293 */;
import { Chrono } from "module_11211" /* 11211 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11284.default(), , , , ];
  new module_11284.default();
  items[1] = new module_11288.default();
  new module_11288.default();
  items[2] = new module_11293.default();
  new module_11293.default();
  items[3] = new module_11289.default();
  new module_11289.default();
  items[4] = new module_11290.default();
  new module_11290.default();
  items1 = [new module_11292.default(), , ];
  new module_11292.default();
  items1[1] = new module_11291.default();
  new module_11291.default();
  items1[2] = new module_11286.default();
  new module_11286.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11257.default));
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
  const _default = new module_11287.default();
  unshift(_default);
  return tmp;
}
const module_11284 = fn(_mod11284);
const module_11286 = fn(_mod11286);
const module_11287 = fn(_mod11287);
const module_11288 = fn(_mod11288);
const module_11289 = fn(_mod11289);
const module_11290 = fn(_mod11290);
const module_11291 = fn(_mod11291);
const module_11292 = fn(_mod11292);
const module_11293 = fn(_mod11293);
const module_11257 = fn(_mod11257);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11287.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11211").Chrono(createConfiguration(true));
const Chrono_export = require("module_11211").Chrono;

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
