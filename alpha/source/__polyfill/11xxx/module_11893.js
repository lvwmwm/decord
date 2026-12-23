// Module ID: 11893
// Function ID: 11894
// Dependencies: [11703, 11710, 11712, 11736, 11748, 11894, 11896, 11897, 11898, 11743]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11893
import _mod11736 from "module_11736" /* 11736 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11743 */;
import _mod11748 from "module_11748" /* 11748 */;
import _mod11894 from "module_11894" /* 11894 */;
import _mod11896 from "module_11896" /* 11896 */;
import _mod11897 from "module_11897" /* 11897 */;
import _mod11898 from "module_11898" /* 11898 */;
import { Chrono } from "module_11703" /* 11703 */;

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
  items = [new module_11748.default(), , , , ];
  new module_11748.default();
  items[1] = new module_11736.default(flag);
  new module_11736.default(flag);
  items[2] = new module_11896.default();
  new module_11896.default();
  items[3] = new module_11894.default();
  new module_11894.default();
  items[4] = new module_11897.default();
  new module_11897.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11898.default();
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
  items = [new module_11748.default(), , , , ];
  new module_11748.default();
  items[1] = new module_11736.default(flag2);
  new module_11736.default(flag2);
  items[2] = new module_11896.default();
  new module_11896.default();
  items[3] = new module_11894.default();
  new module_11894.default();
  items[4] = new module_11897.default();
  new module_11897.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11736 = fn(_mod11736);
const module_11748 = fn(_mod11748);
const module_11894 = fn(_mod11894);
const module_11896 = fn(_mod11896);
const module_11897 = fn(_mod11897);
const module_11898 = fn(_mod11898);
const chrono = new require("module_11703").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11748.default();
items = [_default, , , , ];
const _default1 = new module_11736.default(true);
items[1] = _default1;
const _default2 = new module_11896.default();
items[2] = _default2;
const _default3 = new module_11894.default();
items[3] = _default3;
const _default4 = new module_11897.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
const Chrono_export = require("module_11703").Chrono;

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
