// Module ID: 11832
// Function ID: 11833
// Dependencies: [11833, 11835, 11837, 11838, 11839, 11840, 11841, 11842, 11843, 11844, 11845, 11701, 11708, 11710, 11734, 11846, 11741]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11832
import _mod11734 from "module_11734" /* 11734 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11741 */;
import _mod11833 from "module_11833" /* 11833 */;
import _mod11835 from "module_11835" /* 11835 */;
import _mod11837 from "module_11837" /* 11837 */;
import _mod11838 from "module_11838" /* 11838 */;
import _mod11839 from "module_11839" /* 11839 */;
import _mod11840 from "module_11840" /* 11840 */;
import _mod11841 from "module_11841" /* 11841 */;
import _mod11842 from "module_11842" /* 11842 */;
import _mod11843 from "module_11843" /* 11843 */;
import _mod11844 from "module_11844" /* 11844 */;
import _mod11845 from "module_11845" /* 11845 */;
import _mod11846 from "module_11846" /* 11846 */;
import { Chrono } from "module_11701" /* 11701 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11734.default(true), , , , , ];
  new module_11734.default(true);
  items[1] = new module_11833.default();
  new module_11833.default();
  items[2] = new module_11835.default();
  new module_11835.default();
  items[3] = new module_11844.default();
  new module_11844.default();
  items[4] = new module_11838.default(flag);
  new module_11838.default(flag);
  items[5] = new module_11839.default();
  new module_11839.default();
  items1 = [new module_11841.default(), ];
  new module_11841.default();
  items1[1] = new module_11840.default();
  new module_11840.default();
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
  const tmp = createConfiguration(false);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11842.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11843.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11837.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11845.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11846.default();
  unshift5(_default4);
  return tmp;
}
const module_11833 = fn(_mod11833);
const module_11835 = fn(_mod11835);
const module_11837 = fn(_mod11837);
const module_11838 = fn(_mod11838);
const module_11839 = fn(_mod11839);
const module_11840 = fn(_mod11840);
const module_11841 = fn(_mod11841);
const module_11842 = fn(_mod11842);
const module_11843 = fn(_mod11843);
const module_11844 = fn(_mod11844);
const module_11845 = fn(_mod11845);
const module_11734 = fn(_mod11734);
const module_11846 = fn(_mod11846);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11842.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11843.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11837.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11845.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11846.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11701").Chrono(createConfiguration(true));
const Chrono_export = require("module_11701").Chrono;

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
