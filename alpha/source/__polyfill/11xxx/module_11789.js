// Module ID: 11789
// Function ID: 11790
// Dependencies: [11706, 11713, 11715, 11739, 11790, 11792, 11793, 11794, 11795, 11796, 11797, 11746]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11789
import _mod11739 from "module_11739" /* 11739 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11746 */;
import _mod11790 from "module_11790" /* 11790 */;
import _mod11792 from "module_11792" /* 11792 */;
import _mod11793 from "module_11793" /* 11793 */;
import _mod11794 from "module_11794" /* 11794 */;
import _mod11795 from "module_11795" /* 11795 */;
import _mod11796 from "module_11796" /* 11796 */;
import _mod11797 from "module_11797" /* 11797 */;
import { Chrono } from "module_11706" /* 11706 */;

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
  items = [new module_11739.default(flag2), , , ];
  new module_11739.default(flag2);
  items[1] = new module_11790.default();
  new module_11790.default();
  items[2] = new module_11792.default();
  new module_11792.default();
  items[3] = new module_11795.default();
  new module_11795.default();
  items1 = [new module_11793.default(), ];
  new module_11793.default();
  items1[1] = new module_11794.default();
  new module_11794.default();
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
  const _default = new module_11796.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11797.default();
  push2(_default1);
  return tmp;
}
const module_11739 = fn(_mod11739);
const module_11790 = fn(_mod11790);
const module_11792 = fn(_mod11792);
const module_11793 = fn(_mod11793);
const module_11794 = fn(_mod11794);
const module_11795 = fn(_mod11795);
const module_11796 = fn(_mod11796);
const module_11797 = fn(_mod11797);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11796.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11797.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11706").Chrono(createConfiguration(true));
const Chrono_export = require("module_11706").Chrono;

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
