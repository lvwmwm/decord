// Module ID: 11547
// Function ID: 11548
// Dependencies: [11357, 11364, 11366, 11390, 11402, 11548, 11550, 11551, 11552, 11397]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11547
import _mod11390 from "module_11390" /* 11390 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11397 */;
import _mod11402 from "module_11402" /* 11402 */;
import _mod11548 from "module_11548" /* 11548 */;
import _mod11550 from "module_11550" /* 11550 */;
import _mod11551 from "module_11551" /* 11551 */;
import _mod11552 from "module_11552" /* 11552 */;
import { Chrono } from "module_11357" /* 11357 */;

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
  items = [new module_11402.default(), , , , ];
  new module_11402.default();
  items[1] = new module_11390.default(flag);
  new module_11390.default(flag);
  items[2] = new module_11550.default();
  new module_11550.default();
  items[3] = new module_11548.default();
  new module_11548.default();
  items[4] = new module_11551.default();
  new module_11551.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11552.default();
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
  items = [new module_11402.default(), , , , ];
  new module_11402.default();
  items[1] = new module_11390.default(flag2);
  new module_11390.default(flag2);
  items[2] = new module_11550.default();
  new module_11550.default();
  items[3] = new module_11548.default();
  new module_11548.default();
  items[4] = new module_11551.default();
  new module_11551.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11390 = fn(_mod11390);
const module_11402 = fn(_mod11402);
const module_11548 = fn(_mod11548);
const module_11550 = fn(_mod11550);
const module_11551 = fn(_mod11551);
const module_11552 = fn(_mod11552);
const chrono = new require("module_11357").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11402.default();
items = [_default, , , , ];
const _default1 = new module_11390.default(true);
items[1] = _default1;
const _default2 = new module_11550.default();
items[2] = _default2;
const _default3 = new module_11548.default();
items[3] = _default3;
const _default4 = new module_11551.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
const Chrono_export = require("module_11357").Chrono;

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
