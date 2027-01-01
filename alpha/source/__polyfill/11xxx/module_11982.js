// Module ID: 11982
// Function ID: 11983
// Dependencies: [11899, 11906, 11908, 11932, 11983, 11985, 11986, 11987, 11988, 11989, 11990, 11939]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11982
import _mod11932 from "module_11932" /* 11932 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11939 */;
import _mod11983 from "module_11983" /* 11983 */;
import _mod11985 from "module_11985" /* 11985 */;
import _mod11986 from "module_11986" /* 11986 */;
import _mod11987 from "module_11987" /* 11987 */;
import _mod11988 from "module_11988" /* 11988 */;
import _mod11989 from "module_11989" /* 11989 */;
import _mod11990 from "module_11990" /* 11990 */;
import { Chrono } from "module_11899" /* 11899 */;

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
  items = [new module_11932.default(flag2), , , ];
  new module_11932.default(flag2);
  items[1] = new module_11983.default();
  new module_11983.default();
  items[2] = new module_11985.default();
  new module_11985.default();
  items[3] = new module_11988.default();
  new module_11988.default();
  items1 = [new module_11986.default(), ];
  new module_11986.default();
  items1[1] = new module_11987.default();
  new module_11987.default();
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
  const _default = new module_11989.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11990.default();
  push2(_default1);
  return tmp;
}
const module_11932 = fn(_mod11932);
const module_11983 = fn(_mod11983);
const module_11985 = fn(_mod11985);
const module_11986 = fn(_mod11986);
const module_11987 = fn(_mod11987);
const module_11988 = fn(_mod11988);
const module_11989 = fn(_mod11989);
const module_11990 = fn(_mod11990);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11989.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11990.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11899").Chrono(createConfiguration(true));
const Chrono_export = require("module_11899").Chrono;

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
