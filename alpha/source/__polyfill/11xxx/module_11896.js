// Module ID: 11896
// Function ID: 11897
// Dependencies: [11706, 11713, 11715, 11739, 11751, 11897, 11899, 11900, 11901, 11746]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11896
import _mod11739 from "module_11739" /* 11739 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11746 */;
import _mod11751 from "module_11751" /* 11751 */;
import _mod11897 from "module_11897" /* 11897 */;
import _mod11899 from "module_11899" /* 11899 */;
import _mod11900 from "module_11900" /* 11900 */;
import _mod11901 from "module_11901" /* 11901 */;
import { Chrono } from "module_11706" /* 11706 */;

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
  items = [new module_11751.default(), , , , ];
  new module_11751.default();
  items[1] = new module_11739.default(flag);
  new module_11739.default(flag);
  items[2] = new module_11899.default();
  new module_11899.default();
  items[3] = new module_11897.default();
  new module_11897.default();
  items[4] = new module_11900.default();
  new module_11900.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11901.default();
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
  items = [new module_11751.default(), , , , ];
  new module_11751.default();
  items[1] = new module_11739.default(flag2);
  new module_11739.default(flag2);
  items[2] = new module_11899.default();
  new module_11899.default();
  items[3] = new module_11897.default();
  new module_11897.default();
  items[4] = new module_11900.default();
  new module_11900.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11739 = fn(_mod11739);
const module_11751 = fn(_mod11751);
const module_11897 = fn(_mod11897);
const module_11899 = fn(_mod11899);
const module_11900 = fn(_mod11900);
const module_11901 = fn(_mod11901);
const chrono = new require("module_11706").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11751.default();
items = [_default, , , , ];
const _default1 = new module_11739.default(true);
items[1] = _default1;
const _default2 = new module_11899.default();
items[2] = _default2;
const _default3 = new module_11897.default();
items[3] = _default3;
const _default4 = new module_11900.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
const Chrono_export = require("module_11706").Chrono;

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
