// Module ID: 11559
// Function ID: 11560
// Dependencies: [11369, 11376, 11378, 11402, 11414, 11560, 11562, 11563, 11564, 11409]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11559
import _mod11402 from "module_11402" /* 11402 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11409 */;
import _mod11414 from "module_11414" /* 11414 */;
import _mod11560 from "module_11560" /* 11560 */;
import _mod11562 from "module_11562" /* 11562 */;
import _mod11563 from "module_11563" /* 11563 */;
import _mod11564 from "module_11564" /* 11564 */;
import { Chrono } from "module_11369" /* 11369 */;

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
  items = [new module_11414.default(), , , , ];
  new module_11414.default();
  items[1] = new module_11402.default(flag);
  new module_11402.default(flag);
  items[2] = new module_11562.default();
  new module_11562.default();
  items[3] = new module_11560.default();
  new module_11560.default();
  items[4] = new module_11563.default();
  new module_11563.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11564.default();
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
  items = [new module_11414.default(), , , , ];
  new module_11414.default();
  items[1] = new module_11402.default(flag2);
  new module_11402.default(flag2);
  items[2] = new module_11562.default();
  new module_11562.default();
  items[3] = new module_11560.default();
  new module_11560.default();
  items[4] = new module_11563.default();
  new module_11563.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11402 = fn(_mod11402);
const module_11414 = fn(_mod11414);
const module_11560 = fn(_mod11560);
const module_11562 = fn(_mod11562);
const module_11563 = fn(_mod11563);
const module_11564 = fn(_mod11564);
const chrono = new require("module_11369").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11414.default();
items = [_default, , , , ];
const _default1 = new module_11402.default(true);
items[1] = _default1;
const _default2 = new module_11562.default();
items[2] = _default2;
const _default3 = new module_11560.default();
items[3] = _default3;
const _default4 = new module_11563.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
const Chrono_export = require("module_11369").Chrono;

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
