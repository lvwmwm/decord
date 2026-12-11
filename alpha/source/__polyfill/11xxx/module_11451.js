// Module ID: 11451
// Function ID: 11452
// Dependencies: [11261, 11268, 11270, 11294, 11306, 11452, 11454, 11455, 11456, 11301]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11451
import _mod11294 from "module_11294" /* 11294 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11301 */;
import _mod11306 from "module_11306" /* 11306 */;
import _mod11452 from "module_11452" /* 11452 */;
import _mod11454 from "module_11454" /* 11454 */;
import _mod11455 from "module_11455" /* 11455 */;
import _mod11456 from "module_11456" /* 11456 */;
import { Chrono } from "module_11261" /* 11261 */;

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
  items = [new module_11306.default(), , , , ];
  new module_11306.default();
  items[1] = new module_11294.default(flag);
  new module_11294.default(flag);
  items[2] = new module_11454.default();
  new module_11454.default();
  items[3] = new module_11452.default();
  new module_11452.default();
  items[4] = new module_11455.default();
  new module_11455.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11456.default();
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
  items = [new module_11306.default(), , , , ];
  new module_11306.default();
  items[1] = new module_11294.default(flag2);
  new module_11294.default(flag2);
  items[2] = new module_11454.default();
  new module_11454.default();
  items[3] = new module_11452.default();
  new module_11452.default();
  items[4] = new module_11455.default();
  new module_11455.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11294 = fn(_mod11294);
const module_11306 = fn(_mod11306);
const module_11452 = fn(_mod11452);
const module_11454 = fn(_mod11454);
const module_11455 = fn(_mod11455);
const module_11456 = fn(_mod11456);
const chrono = new require("module_11261").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11306.default();
items = [_default, , , , ];
const _default1 = new module_11294.default(true);
items[1] = _default1;
const _default2 = new module_11454.default();
items[2] = _default2;
const _default3 = new module_11452.default();
items[3] = _default3;
const _default4 = new module_11455.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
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
