// Module ID: 11897
// Function ID: 11898
// Dependencies: [11707, 11714, 11716, 11740, 11752, 11898, 11900, 11901, 11902, 11747]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11897
import _mod11740 from "module_11740" /* 11740 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11747 */;
import _mod11752 from "module_11752" /* 11752 */;
import _mod11898 from "module_11898" /* 11898 */;
import _mod11900 from "module_11900" /* 11900 */;
import _mod11901 from "module_11901" /* 11901 */;
import _mod11902 from "module_11902" /* 11902 */;
import { Chrono } from "module_11707" /* 11707 */;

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
  items = [new module_11752.default(), , , , ];
  new module_11752.default();
  items[1] = new module_11740.default(flag);
  new module_11740.default(flag);
  items[2] = new module_11900.default();
  new module_11900.default();
  items[3] = new module_11898.default();
  new module_11898.default();
  items[4] = new module_11901.default();
  new module_11901.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11902.default();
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
  items = [new module_11752.default(), , , , ];
  new module_11752.default();
  items[1] = new module_11740.default(flag2);
  new module_11740.default(flag2);
  items[2] = new module_11900.default();
  new module_11900.default();
  items[3] = new module_11898.default();
  new module_11898.default();
  items[4] = new module_11901.default();
  new module_11901.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11740 = fn(_mod11740);
const module_11752 = fn(_mod11752);
const module_11898 = fn(_mod11898);
const module_11900 = fn(_mod11900);
const module_11901 = fn(_mod11901);
const module_11902 = fn(_mod11902);
const chrono = new require("module_11707").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11752.default();
items = [_default, , , , ];
const _default1 = new module_11740.default(true);
items[1] = _default1;
const _default2 = new module_11900.default();
items[2] = _default2;
const _default3 = new module_11898.default();
items[3] = _default3;
const _default4 = new module_11901.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
const Chrono_export = require("module_11707").Chrono;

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
