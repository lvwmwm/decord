// Module ID: 11549
// Function ID: 11550
// Dependencies: [11359, 11366, 11368, 11392, 11404, 11550, 11552, 11553, 11554, 11399]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11549
import _mod11392 from "module_11392" /* 11392 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11399 */;
import _mod11404 from "module_11404" /* 11404 */;
import _mod11550 from "module_11550" /* 11550 */;
import _mod11552 from "module_11552" /* 11552 */;
import _mod11553 from "module_11553" /* 11553 */;
import _mod11554 from "module_11554" /* 11554 */;
import { Chrono } from "module_11359" /* 11359 */;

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
  items = [new module_11404.default(), , , , ];
  new module_11404.default();
  items[1] = new module_11392.default(flag);
  new module_11392.default(flag);
  items[2] = new module_11552.default();
  new module_11552.default();
  items[3] = new module_11550.default();
  new module_11550.default();
  items[4] = new module_11553.default();
  new module_11553.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11554.default();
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
  items = [new module_11404.default(), , , , ];
  new module_11404.default();
  items[1] = new module_11392.default(flag2);
  new module_11392.default(flag2);
  items[2] = new module_11552.default();
  new module_11552.default();
  items[3] = new module_11550.default();
  new module_11550.default();
  items[4] = new module_11553.default();
  new module_11553.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11392 = fn(_mod11392);
const module_11404 = fn(_mod11404);
const module_11550 = fn(_mod11550);
const module_11552 = fn(_mod11552);
const module_11553 = fn(_mod11553);
const module_11554 = fn(_mod11554);
const chrono = new require("module_11359").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11404.default();
items = [_default, , , , ];
const _default1 = new module_11392.default(true);
items[1] = _default1;
const _default2 = new module_11552.default();
items[2] = _default2;
const _default3 = new module_11550.default();
items[3] = _default3;
const _default4 = new module_11553.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
const Chrono_export = require("module_11359").Chrono;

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
