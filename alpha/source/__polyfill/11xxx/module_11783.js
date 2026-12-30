// Module ID: 11783
// Function ID: 11784
// Dependencies: [11724, 11731, 11733, 11784, 11785, 11757, 11786, 11787, 11788, 11789, 11791, 11792, 11793, 11794, 11795, 11764]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11783
import _mod11757 from "module_11757" /* 11757 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11764 */;
import _mod11784 from "module_11784" /* 11784 */;
import _mod11785 from "module_11785" /* 11785 */;
import _mod11786 from "module_11786" /* 11786 */;
import _mod11787 from "module_11787" /* 11787 */;
import _mod11788 from "module_11788" /* 11788 */;
import _mod11789 from "module_11789" /* 11789 */;
import _mod11791 from "module_11791" /* 11791 */;
import _mod11792 from "module_11792" /* 11792 */;
import _mod11793 from "module_11793" /* 11793 */;
import _mod11794 from "module_11794" /* 11794 */;
import _mod11795 from "module_11795" /* 11795 */;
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
  items = [new module_11757.default(flag2), , , , , , ];
  new module_11757.default(flag2);
  items[1] = new module_11792.default();
  new module_11792.default();
  items[2] = new module_11786.default();
  new module_11786.default();
  items[3] = new module_11791.default();
  new module_11791.default();
  items[4] = new module_11793.default();
  new module_11793.default();
  items[5] = new module_11794.default();
  new module_11794.default();
  items[6] = new module_11789.default();
  new module_11789.default();
  items1 = [new module_11787.default(), ];
  new module_11787.default();
  items1[1] = new module_11788.default();
  new module_11788.default();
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
  const unshift = parsers.unshift;
  const _default = new module_11784.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11785.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11795.default();
  unshift3(_default2);
  return tmp;
}
const module_11784 = fn(_mod11784);
const module_11785 = fn(_mod11785);
const module_11757 = fn(_mod11757);
const module_11786 = fn(_mod11786);
const module_11787 = fn(_mod11787);
const module_11788 = fn(_mod11788);
const module_11789 = fn(_mod11789);
const module_11791 = fn(_mod11791);
const module_11792 = fn(_mod11792);
const module_11793 = fn(_mod11793);
const module_11794 = fn(_mod11794);
const module_11795 = fn(_mod11795);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11784.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11785.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11795.default();
unshift3(_default2);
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
