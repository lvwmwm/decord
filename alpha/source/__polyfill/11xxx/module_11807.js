// Module ID: 11807
// Function ID: 11808
// Dependencies: [11724, 11731, 11733, 11757, 11808, 11810, 11811, 11812, 11813, 11814, 11815, 11764]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11807
import _mod11757 from "module_11757" /* 11757 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11764 */;
import _mod11808 from "module_11808" /* 11808 */;
import _mod11810 from "module_11810" /* 11810 */;
import _mod11811 from "module_11811" /* 11811 */;
import _mod11812 from "module_11812" /* 11812 */;
import _mod11813 from "module_11813" /* 11813 */;
import _mod11814 from "module_11814" /* 11814 */;
import _mod11815 from "module_11815" /* 11815 */;
import { Chrono } from "module_11724" /* 11724 */;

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
  items = [new module_11757.default(flag2), , , ];
  new module_11757.default(flag2);
  items[1] = new module_11808.default();
  new module_11808.default();
  items[2] = new module_11810.default();
  new module_11810.default();
  items[3] = new module_11813.default();
  new module_11813.default();
  items1 = [new module_11811.default(), ];
  new module_11811.default();
  items1[1] = new module_11812.default();
  new module_11812.default();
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
  const _default = new module_11814.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11815.default();
  push2(_default1);
  return tmp;
}
const module_11757 = fn(_mod11757);
const module_11808 = fn(_mod11808);
const module_11810 = fn(_mod11810);
const module_11811 = fn(_mod11811);
const module_11812 = fn(_mod11812);
const module_11813 = fn(_mod11813);
const module_11814 = fn(_mod11814);
const module_11815 = fn(_mod11815);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11814.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11815.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11724").Chrono(createConfiguration(true));
const Chrono_export = require("module_11724").Chrono;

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
