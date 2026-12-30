// Module ID: 11796
// Function ID: 11797
// Dependencies: [11797, 11799, 11800, 11801, 11802, 11803, 11804, 11724, 11731, 11733, 11805, 11806, 11770, 11764]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11796
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11764 */;
import _mod11770 from "module_11770" /* 11770 */;
import _mod11797 from "module_11797" /* 11797 */;
import _mod11799 from "module_11799" /* 11799 */;
import _mod11800 from "module_11800" /* 11800 */;
import _mod11801 from "module_11801" /* 11801 */;
import _mod11802 from "module_11802" /* 11802 */;
import _mod11803 from "module_11803" /* 11803 */;
import _mod11804 from "module_11804" /* 11804 */;
import _mod11805 from "module_11805" /* 11805 */;
import _mod11806 from "module_11806" /* 11806 */;
import { Chrono } from "module_11724" /* 11724 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11797.default(), , , , ];
  new module_11797.default();
  items[1] = new module_11801.default();
  new module_11801.default();
  items[2] = new module_11806.default();
  new module_11806.default();
  items[3] = new module_11802.default();
  new module_11802.default();
  items[4] = new module_11803.default();
  new module_11803.default();
  items1 = [new module_11805.default(), , ];
  new module_11805.default();
  items1[1] = new module_11804.default();
  new module_11804.default();
  items1[2] = new module_11799.default();
  new module_11799.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11770.default));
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
  const tmp = createConfiguration(false);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11800.default();
  unshift(_default);
  return tmp;
}
const module_11797 = fn(_mod11797);
const module_11799 = fn(_mod11799);
const module_11800 = fn(_mod11800);
const module_11801 = fn(_mod11801);
const module_11802 = fn(_mod11802);
const module_11803 = fn(_mod11803);
const module_11804 = fn(_mod11804);
const module_11805 = fn(_mod11805);
const module_11806 = fn(_mod11806);
const module_11770 = fn(_mod11770);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11800.default();
unshift(_default);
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
