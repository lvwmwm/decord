// Module ID: 11333
// Function ID: 11334
// Dependencies: [11334, 11336, 11337, 11338, 11339, 11340, 11341, 11261, 11268, 11270, 11342, 11343, 11307, 11301]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11333
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11301 */;
import _mod11307 from "module_11307" /* 11307 */;
import _mod11334 from "module_11334" /* 11334 */;
import _mod11336 from "module_11336" /* 11336 */;
import _mod11337 from "module_11337" /* 11337 */;
import _mod11338 from "module_11338" /* 11338 */;
import _mod11339 from "module_11339" /* 11339 */;
import _mod11340 from "module_11340" /* 11340 */;
import _mod11341 from "module_11341" /* 11341 */;
import _mod11342 from "module_11342" /* 11342 */;
import _mod11343 from "module_11343" /* 11343 */;
import { Chrono } from "module_11261" /* 11261 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11334.default(), , , , ];
  new module_11334.default();
  items[1] = new module_11338.default();
  new module_11338.default();
  items[2] = new module_11343.default();
  new module_11343.default();
  items[3] = new module_11339.default();
  new module_11339.default();
  items[4] = new module_11340.default();
  new module_11340.default();
  items1 = [new module_11342.default(), , ];
  new module_11342.default();
  items1[1] = new module_11341.default();
  new module_11341.default();
  items1[2] = new module_11336.default();
  new module_11336.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11307.default));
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
  const _default = new module_11337.default();
  unshift(_default);
  return tmp;
}
const module_11334 = fn(_mod11334);
const module_11336 = fn(_mod11336);
const module_11337 = fn(_mod11337);
const module_11338 = fn(_mod11338);
const module_11339 = fn(_mod11339);
const module_11340 = fn(_mod11340);
const module_11341 = fn(_mod11341);
const module_11342 = fn(_mod11342);
const module_11343 = fn(_mod11343);
const module_11307 = fn(_mod11307);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11337.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11261").Chrono(createConfiguration(true));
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
export const casual = chrono;
export const strict = chrono1;
