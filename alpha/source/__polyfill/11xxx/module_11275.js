// Module ID: 11275
// Function ID: 11276
// Dependencies: [11192, 11199, 11201, 11225, 11276, 11278, 11279, 11280, 11281, 11282, 11283, 11232]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11275
import _mod11225 from "module_11225" /* 11225 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11232 */;
import _mod11276 from "module_11276" /* 11276 */;
import _mod11278 from "module_11278" /* 11278 */;
import _mod11279 from "module_11279" /* 11279 */;
import _mod11280 from "module_11280" /* 11280 */;
import _mod11281 from "module_11281" /* 11281 */;
import _mod11282 from "module_11282" /* 11282 */;
import _mod11283 from "module_11283" /* 11283 */;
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
  items = [new module_11225.default(flag2), , , ];
  new module_11225.default(flag2);
  items[1] = new module_11276.default();
  new module_11276.default();
  items[2] = new module_11278.default();
  new module_11278.default();
  items[3] = new module_11281.default();
  new module_11281.default();
  items1 = [new module_11279.default(), ];
  new module_11279.default();
  items1[1] = new module_11280.default();
  new module_11280.default();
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
  const _default = new module_11282.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11283.default();
  push2(_default1);
  return tmp;
}
const module_11225 = fn(_mod11225);
const module_11276 = fn(_mod11276);
const module_11278 = fn(_mod11278);
const module_11279 = fn(_mod11279);
const module_11280 = fn(_mod11280);
const module_11281 = fn(_mod11281);
const module_11282 = fn(_mod11282);
const module_11283 = fn(_mod11283);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11282.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11283.default();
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
