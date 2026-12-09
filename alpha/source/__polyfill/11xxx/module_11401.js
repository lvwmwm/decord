// Module ID: 11401
// Function ID: 11402
// Dependencies: [11211, 11218, 11220, 11244, 11256, 11402, 11404, 11405, 11406, 11251]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11401
import _mod11244 from "module_11244" /* 11244 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11251 */;
import _mod11256 from "module_11256" /* 11256 */;
import _mod11402 from "module_11402" /* 11402 */;
import _mod11404 from "module_11404" /* 11404 */;
import _mod11405 from "module_11405" /* 11405 */;
import _mod11406 from "module_11406" /* 11406 */;
import { Chrono } from "module_11211" /* 11211 */;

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
  items = [new module_11256.default(), , , , ];
  new module_11256.default();
  items[1] = new module_11244.default(flag);
  new module_11244.default(flag);
  items[2] = new module_11404.default();
  new module_11404.default();
  items[3] = new module_11402.default();
  new module_11402.default();
  items[4] = new module_11405.default();
  new module_11405.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11406.default();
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
  items = [new module_11256.default(), , , , ];
  new module_11256.default();
  items[1] = new module_11244.default(flag2);
  new module_11244.default(flag2);
  items[2] = new module_11404.default();
  new module_11404.default();
  items[3] = new module_11402.default();
  new module_11402.default();
  items[4] = new module_11405.default();
  new module_11405.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11244 = fn(_mod11244);
const module_11256 = fn(_mod11256);
const module_11402 = fn(_mod11402);
const module_11404 = fn(_mod11404);
const module_11405 = fn(_mod11405);
const module_11406 = fn(_mod11406);
const chrono = new require("module_11211").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11256.default();
items = [_default, , , , ];
const _default1 = new module_11244.default(true);
items[1] = _default1;
const _default2 = new module_11404.default();
items[2] = _default2;
const _default3 = new module_11402.default();
items[3] = _default3;
const _default4 = new module_11405.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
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
