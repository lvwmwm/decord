// Module ID: 11125
// Function ID: 11126
// Dependencies: [10935, 10942, 10944, 10968, 10980, 11126, 11128, 11129, 11130, 10975]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11125
import _mod10968 from "module_10968" /* 10968 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10975 */;
import _mod10980 from "module_10980" /* 10980 */;
import _mod11126 from "module_11126" /* 11126 */;
import _mod11128 from "module_11128" /* 11128 */;
import _mod11129 from "module_11129" /* 11129 */;
import _mod11130 from "module_11130" /* 11130 */;
import { Chrono } from "module_10935" /* 10935 */;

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
  items = [new module_10980.default(), , , , ];
  new module_10980.default();
  items[1] = new module_10968.default(flag);
  new module_10968.default(flag);
  items[2] = new module_11128.default();
  new module_11128.default();
  items[3] = new module_11126.default();
  new module_11126.default();
  items[4] = new module_11129.default();
  new module_11129.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11130.default();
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
  items = [new module_10980.default(), , , , ];
  new module_10980.default();
  items[1] = new module_10968.default(flag2);
  new module_10968.default(flag2);
  items[2] = new module_11128.default();
  new module_11128.default();
  items[3] = new module_11126.default();
  new module_11126.default();
  items[4] = new module_11129.default();
  new module_11129.default();
  return includeCommonConfiguration(obj, flag);
}
const module_10968 = fn(_mod10968);
const module_10980 = fn(_mod10980);
const module_11126 = fn(_mod11126);
const module_11128 = fn(_mod11128);
const module_11129 = fn(_mod11129);
const module_11130 = fn(_mod11130);
const chrono = new require("module_10935").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_10980.default();
items = [_default, , , , ];
const _default1 = new module_10968.default(true);
items[1] = _default1;
const _default2 = new module_11128.default();
items[2] = _default2;
const _default3 = new module_11126.default();
items[3] = _default3;
const _default4 = new module_11129.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
const Chrono_export = require("module_10935").Chrono;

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
