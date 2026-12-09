// Module ID: 11294
// Function ID: 11295
// Dependencies: [11211, 11218, 11220, 11244, 11295, 11297, 11298, 11299, 11300, 11301, 11302, 11251]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11294
import _mod11244 from "module_11244" /* 11244 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11251 */;
import _mod11295 from "module_11295" /* 11295 */;
import _mod11297 from "module_11297" /* 11297 */;
import _mod11298 from "module_11298" /* 11298 */;
import _mod11299 from "module_11299" /* 11299 */;
import _mod11300 from "module_11300" /* 11300 */;
import _mod11301 from "module_11301" /* 11301 */;
import _mod11302 from "module_11302" /* 11302 */;
import { Chrono } from "module_11211" /* 11211 */;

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
  items = [new module_11244.default(flag2), , , ];
  new module_11244.default(flag2);
  items[1] = new module_11295.default();
  new module_11295.default();
  items[2] = new module_11297.default();
  new module_11297.default();
  items[3] = new module_11300.default();
  new module_11300.default();
  items1 = [new module_11298.default(), ];
  new module_11298.default();
  items1[1] = new module_11299.default();
  new module_11299.default();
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
  const _default = new module_11301.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11302.default();
  push2(_default1);
  return tmp;
}
const module_11244 = fn(_mod11244);
const module_11295 = fn(_mod11295);
const module_11297 = fn(_mod11297);
const module_11298 = fn(_mod11298);
const module_11299 = fn(_mod11299);
const module_11300 = fn(_mod11300);
const module_11301 = fn(_mod11301);
const module_11302 = fn(_mod11302);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11301.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11302.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11211").Chrono(createConfiguration(true));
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
