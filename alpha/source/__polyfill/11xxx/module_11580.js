// Module ID: 11580
// Function ID: 11581
// Dependencies: [11390, 11397, 11399, 11423, 11435, 11581, 11583, 11584, 11585, 11430]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11580
import _mod11423 from "module_11423" /* 11423 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11430 */;
import _mod11435 from "module_11435" /* 11435 */;
import _mod11581 from "module_11581" /* 11581 */;
import _mod11583 from "module_11583" /* 11583 */;
import _mod11584 from "module_11584" /* 11584 */;
import _mod11585 from "module_11585" /* 11585 */;
import { Chrono } from "module_11390" /* 11390 */;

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
  items = [new module_11435.default(), , , , ];
  new module_11435.default();
  items[1] = new module_11423.default(flag);
  new module_11423.default(flag);
  items[2] = new module_11583.default();
  new module_11583.default();
  items[3] = new module_11581.default();
  new module_11581.default();
  items[4] = new module_11584.default();
  new module_11584.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11585.default();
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
  items = [new module_11435.default(), , , , ];
  new module_11435.default();
  items[1] = new module_11423.default(flag2);
  new module_11423.default(flag2);
  items[2] = new module_11583.default();
  new module_11583.default();
  items[3] = new module_11581.default();
  new module_11581.default();
  items[4] = new module_11584.default();
  new module_11584.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11423 = fn(_mod11423);
const module_11435 = fn(_mod11435);
const module_11581 = fn(_mod11581);
const module_11583 = fn(_mod11583);
const module_11584 = fn(_mod11584);
const module_11585 = fn(_mod11585);
const chrono = new require("module_11390").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11435.default();
items = [_default, , , , ];
const _default1 = new module_11423.default(true);
items[1] = _default1;
const _default2 = new module_11583.default();
items[2] = _default2;
const _default3 = new module_11581.default();
items[3] = _default3;
const _default4 = new module_11584.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
const Chrono_export = require("module_11390").Chrono;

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
