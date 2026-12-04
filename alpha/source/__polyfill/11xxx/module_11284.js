// Module ID: 11284
// Function ID: 11285
// Dependencies: [11094, 11101, 11103, 11127, 11139, 11285, 11287, 11288, 11289, 11134]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11284
import _mod11127 from "module_11127" /* 11127 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11134 */;
import _mod11139 from "module_11139" /* 11139 */;
import _mod11285 from "module_11285" /* 11285 */;
import _mod11287 from "module_11287" /* 11287 */;
import _mod11288 from "module_11288" /* 11288 */;
import _mod11289 from "module_11289" /* 11289 */;
import { Chrono } from "module_11094" /* 11094 */;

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
  items = [new module_11139.default(), , , , ];
  new module_11139.default();
  items[1] = new module_11127.default(flag);
  new module_11127.default(flag);
  items[2] = new module_11287.default();
  new module_11287.default();
  items[3] = new module_11285.default();
  new module_11285.default();
  items[4] = new module_11288.default();
  new module_11288.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11289.default();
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
  items = [new module_11139.default(), , , , ];
  new module_11139.default();
  items[1] = new module_11127.default(flag2);
  new module_11127.default(flag2);
  items[2] = new module_11287.default();
  new module_11287.default();
  items[3] = new module_11285.default();
  new module_11285.default();
  items[4] = new module_11288.default();
  new module_11288.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11127 = fn(_mod11127);
const module_11139 = fn(_mod11139);
const module_11285 = fn(_mod11285);
const module_11287 = fn(_mod11287);
const module_11288 = fn(_mod11288);
const module_11289 = fn(_mod11289);
const chrono = new require("module_11094").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11139.default();
items = [_default, , , , ];
const _default1 = new module_11127.default(true);
items[1] = _default1;
const _default2 = new module_11287.default();
items[2] = _default2;
const _default3 = new module_11285.default();
items[3] = _default3;
const _default4 = new module_11288.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
const Chrono_export = require("module_11094").Chrono;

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
