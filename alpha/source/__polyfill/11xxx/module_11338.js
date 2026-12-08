// Module ID: 11338
// Function ID: 11339
// Dependencies: [11192, 11199, 11201, 11225, 11339, 11341, 11342, 11343, 11344, 11345, 11346, 11347, 11232]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11338
import _mod11225 from "module_11225" /* 11225 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11232 */;
import _mod11339 from "module_11339" /* 11339 */;
import _mod11341 from "module_11341" /* 11341 */;
import _mod11342 from "module_11342" /* 11342 */;
import _mod11343 from "module_11343" /* 11343 */;
import _mod11344 from "module_11344" /* 11344 */;
import _mod11345 from "module_11345" /* 11345 */;
import _mod11346 from "module_11346" /* 11346 */;
import _mod11347 from "module_11347" /* 11347 */;
import { Chrono } from "module_11192" /* 11192 */;

const require = globalThis.__r;

function createConfiguration(flag, arg1) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = arg1;
  if (arg1 === undefined) {
    flag2 = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11225.default(flag2), , , , ];
  new module_11225.default(flag2);
  items[1] = new module_11339.default();
  new module_11339.default();
  items[2] = new module_11341.default();
  new module_11341.default();
  items[3] = new module_11344.default();
  new module_11344.default();
  items[4] = new module_11347.default();
  new module_11347.default();
  items1 = [new module_11342.default(), ];
  new module_11342.default();
  items1[1] = new module_11343.default();
  new module_11343.default();
  return includeCommonConfiguration(obj, flag);
}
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
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  const tmp = createConfiguration(false, flag);
  const parsers = tmp.parsers;
  const push = parsers.push;
  const _default = new module_11345.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11346.default();
  push2(_default1);
  return tmp;
}
const module_11225 = fn(_mod11225);
const module_11339 = fn(_mod11339);
const module_11341 = fn(_mod11341);
const module_11342 = fn(_mod11342);
const module_11343 = fn(_mod11343);
const module_11344 = fn(_mod11344);
const module_11345 = fn(_mod11345);
const module_11346 = fn(_mod11346);
const module_11347 = fn(_mod11347);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11345.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11346.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11192").Chrono(createConfiguration(true));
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
