// Module ID: 11335
// Function ID: 11336
// Dependencies: [11145, 11152, 11154, 11178, 11190, 11336, 11338, 11339, 11340, 11185]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11335
import _mod11178 from "module_11178" /* 11178 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11185 */;
import _mod11190 from "module_11190" /* 11190 */;
import _mod11336 from "module_11336" /* 11336 */;
import _mod11338 from "module_11338" /* 11338 */;
import _mod11339 from "module_11339" /* 11339 */;
import _mod11340 from "module_11340" /* 11340 */;
import { Chrono } from "module_11145" /* 11145 */;

const require = globalThis.__r;

let items;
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
  let items;
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: [] };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11190.default(), , , , ];
  new module_11190.default();
  items[1] = new module_11178.default(flag);
  new module_11178.default(flag);
  items[2] = new module_11338.default();
  new module_11338.default();
  items[3] = new module_11336.default();
  new module_11336.default();
  items[4] = new module_11339.default();
  new module_11339.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11340.default();
  unshift(_default5);
  return result;
}
function createConfiguration(flag) {
  let items;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = arg1;
  if (arg1 === undefined) {
    flag2 = true;
  }
  const obj = { parsers: items, refiners: [] };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11190.default(), , , , ];
  new module_11190.default();
  items[1] = new module_11178.default(flag2);
  new module_11178.default(flag2);
  items[2] = new module_11338.default();
  new module_11338.default();
  items[3] = new module_11336.default();
  new module_11336.default();
  items[4] = new module_11339.default();
  new module_11339.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11178 = fn(_mod11178);
const module_11190 = fn(_mod11190);
const module_11336 = fn(_mod11336);
const module_11338 = fn(_mod11338);
const module_11339 = fn(_mod11339);
const module_11340 = fn(_mod11340);
const chrono = new require("module_11145").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11190.default();
items = [_default, , , , ];
const _default1 = new module_11178.default(true);
items[1] = _default1;
const _default2 = new module_11338.default();
items[2] = _default2;
const _default3 = new module_11336.default();
items[3] = _default3;
const _default4 = new module_11339.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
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
