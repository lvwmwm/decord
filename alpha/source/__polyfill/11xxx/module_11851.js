// Module ID: 11851
// Function ID: 11852
// Dependencies: [11766, 11724, 11731, 11733, 11852, 11835, 11837, 11838, 11839, 11840, 11853, 11854, 11764]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11851
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11764 */;
import _mod11766 from "module_11766" /* 11766 */;
import _mod11835 from "module_11835" /* 11835 */;
import _mod11837 from "module_11837" /* 11837 */;
import _mod11838 from "module_11838" /* 11838 */;
import _mod11839 from "module_11839" /* 11839 */;
import _mod11840 from "module_11840" /* 11840 */;
import _mod11852 from "module_11852" /* 11852 */;
import _mod11853 from "module_11853" /* 11853 */;
import _mod11854 from "module_11854" /* 11854 */;
import { Chrono } from "module_11724" /* 11724 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11835.default(), , , , ];
  new module_11835.default();
  items[1] = new module_11838.default();
  new module_11838.default();
  items[2] = new module_11840.default();
  new module_11840.default();
  items[3] = new module_11839.default();
  new module_11839.default();
  items[4] = new module_11837.default();
  new module_11837.default();
  items1 = [new module_11853.default(), ];
  new module_11853.default();
  items1[1] = new module_11854.default();
  new module_11854.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11766.default));
  return result;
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
  const tmp = createConfiguration();
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11852.default();
  unshift(_default);
  return tmp;
}
const module_11766 = fn(_mod11766);
const module_11852 = fn(_mod11852);
const module_11835 = fn(_mod11835);
const module_11837 = fn(_mod11837);
const module_11838 = fn(_mod11838);
const module_11839 = fn(_mod11839);
const module_11840 = fn(_mod11840);
const module_11853 = fn(_mod11853);
const module_11854 = fn(_mod11854);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11852.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11852.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11724").Chrono(createConfiguration());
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
export const hans = chrono;
export const casual = chrono2;
export const strict = chrono1;
