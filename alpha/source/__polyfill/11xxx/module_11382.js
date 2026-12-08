// Module ID: 11382
// Function ID: 11383
// Dependencies: [11192, 11199, 11201, 11225, 11237, 11383, 11385, 11386, 11387, 11232]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11382
import _mod11225 from "module_11225" /* 11225 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11232 */;
import _mod11237 from "module_11237" /* 11237 */;
import _mod11383 from "module_11383" /* 11383 */;
import _mod11385 from "module_11385" /* 11385 */;
import _mod11386 from "module_11386" /* 11386 */;
import _mod11387 from "module_11387" /* 11387 */;
import { Chrono } from "module_11192" /* 11192 */;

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
  items = [new module_11237.default(), , , , ];
  new module_11237.default();
  items[1] = new module_11225.default(flag);
  new module_11225.default(flag);
  items[2] = new module_11385.default();
  new module_11385.default();
  items[3] = new module_11383.default();
  new module_11383.default();
  items[4] = new module_11386.default();
  new module_11386.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11387.default();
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
  items = [new module_11237.default(), , , , ];
  new module_11237.default();
  items[1] = new module_11225.default(flag2);
  new module_11225.default(flag2);
  items[2] = new module_11385.default();
  new module_11385.default();
  items[3] = new module_11383.default();
  new module_11383.default();
  items[4] = new module_11386.default();
  new module_11386.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11225 = fn(_mod11225);
const module_11237 = fn(_mod11237);
const module_11383 = fn(_mod11383);
const module_11385 = fn(_mod11385);
const module_11386 = fn(_mod11386);
const module_11387 = fn(_mod11387);
const chrono = new require("module_11192").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11237.default();
items = [_default, , , , ];
const _default1 = new module_11225.default(true);
items[1] = _default1;
const _default2 = new module_11385.default();
items[2] = _default2;
const _default3 = new module_11383.default();
items[3] = _default3;
const _default4 = new module_11386.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
const Chrono_export = require("module_11192").Chrono;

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
