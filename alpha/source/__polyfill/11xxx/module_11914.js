// Module ID: 11914
// Function ID: 11915
// Dependencies: [11724, 11731, 11733, 11757, 11769, 11915, 11917, 11918, 11919, 11764]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11914
import _mod11757 from "module_11757" /* 11757 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11764 */;
import _mod11769 from "module_11769" /* 11769 */;
import _mod11915 from "module_11915" /* 11915 */;
import _mod11917 from "module_11917" /* 11917 */;
import _mod11918 from "module_11918" /* 11918 */;
import _mod11919 from "module_11919" /* 11919 */;
import { Chrono } from "module_11724" /* 11724 */;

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
  items = [new module_11769.default(), , , , ];
  new module_11769.default();
  items[1] = new module_11757.default(flag);
  new module_11757.default(flag);
  items[2] = new module_11917.default();
  new module_11917.default();
  items[3] = new module_11915.default();
  new module_11915.default();
  items[4] = new module_11918.default();
  new module_11918.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11919.default();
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
  items = [new module_11769.default(), , , , ];
  new module_11769.default();
  items[1] = new module_11757.default(flag2);
  new module_11757.default(flag2);
  items[2] = new module_11917.default();
  new module_11917.default();
  items[3] = new module_11915.default();
  new module_11915.default();
  items[4] = new module_11918.default();
  new module_11918.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11757 = fn(_mod11757);
const module_11769 = fn(_mod11769);
const module_11915 = fn(_mod11915);
const module_11917 = fn(_mod11917);
const module_11918 = fn(_mod11918);
const module_11919 = fn(_mod11919);
const chrono = new require("module_11724").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11769.default();
items = [_default, , , , ];
const _default1 = new module_11757.default(true);
items[1] = _default1;
const _default2 = new module_11917.default();
items[2] = _default2;
const _default3 = new module_11915.default();
items[3] = _default3;
const _default4 = new module_11918.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
const Chrono_export = require("module_11724").Chrono;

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
