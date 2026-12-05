// Module ID: 11228
// Function ID: 11229
// Dependencies: [11145, 11152, 11154, 11178, 11229, 11231, 11232, 11233, 11234, 11235, 11236, 11185]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11228
import _mod11178 from "module_11178" /* 11178 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11185 */;
import _mod11229 from "module_11229" /* 11229 */;
import _mod11231 from "module_11231" /* 11231 */;
import _mod11232 from "module_11232" /* 11232 */;
import _mod11233 from "module_11233" /* 11233 */;
import _mod11234 from "module_11234" /* 11234 */;
import _mod11235 from "module_11235" /* 11235 */;
import _mod11236 from "module_11236" /* 11236 */;
import { Chrono } from "module_11145" /* 11145 */;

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
  items = [new module_11178.default(flag2), , , ];
  new module_11178.default(flag2);
  items[1] = new module_11229.default();
  new module_11229.default();
  items[2] = new module_11231.default();
  new module_11231.default();
  items[3] = new module_11234.default();
  new module_11234.default();
  items1 = [new module_11232.default(), ];
  new module_11232.default();
  items1[1] = new module_11233.default();
  new module_11233.default();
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
  const _default = new module_11235.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11236.default();
  push2(_default1);
  return tmp;
}
const module_11178 = fn(_mod11178);
const module_11229 = fn(_mod11229);
const module_11231 = fn(_mod11231);
const module_11232 = fn(_mod11232);
const module_11233 = fn(_mod11233);
const module_11234 = fn(_mod11234);
const module_11235 = fn(_mod11235);
const module_11236 = fn(_mod11236);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11235.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11236.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11145").Chrono(createConfiguration(true));
const Chrono_export = require("module_11145").Chrono;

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
