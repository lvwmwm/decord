// Module ID: 11838
// Function ID: 11839
// Dependencies: [11839, 11841, 11843, 11844, 11845, 11846, 11847, 11848, 11849, 11850, 11851, 11707, 11714, 11716, 11740, 11852, 11747]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11838
import _mod11740 from "module_11740" /* 11740 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11747 */;
import _mod11839 from "module_11839" /* 11839 */;
import _mod11841 from "module_11841" /* 11841 */;
import _mod11843 from "module_11843" /* 11843 */;
import _mod11844 from "module_11844" /* 11844 */;
import _mod11845 from "module_11845" /* 11845 */;
import _mod11846 from "module_11846" /* 11846 */;
import _mod11847 from "module_11847" /* 11847 */;
import _mod11848 from "module_11848" /* 11848 */;
import _mod11849 from "module_11849" /* 11849 */;
import _mod11850 from "module_11850" /* 11850 */;
import _mod11851 from "module_11851" /* 11851 */;
import _mod11852 from "module_11852" /* 11852 */;
import { Chrono } from "module_11707" /* 11707 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11740.default(true), , , , , ];
  new module_11740.default(true);
  items[1] = new module_11839.default();
  new module_11839.default();
  items[2] = new module_11841.default();
  new module_11841.default();
  items[3] = new module_11850.default();
  new module_11850.default();
  items[4] = new module_11844.default(flag);
  new module_11844.default(flag);
  items[5] = new module_11845.default();
  new module_11845.default();
  items1 = [new module_11847.default(), ];
  new module_11847.default();
  items1[1] = new module_11846.default();
  new module_11846.default();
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
  const _default = new module_11848.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11849.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11843.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11851.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11852.default();
  unshift5(_default4);
  return tmp;
}
const module_11839 = fn(_mod11839);
const module_11841 = fn(_mod11841);
const module_11843 = fn(_mod11843);
const module_11844 = fn(_mod11844);
const module_11845 = fn(_mod11845);
const module_11846 = fn(_mod11846);
const module_11847 = fn(_mod11847);
const module_11848 = fn(_mod11848);
const module_11849 = fn(_mod11849);
const module_11850 = fn(_mod11850);
const module_11851 = fn(_mod11851);
const module_11740 = fn(_mod11740);
const module_11852 = fn(_mod11852);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11848.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11849.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11843.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11851.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11852.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11707").Chrono(createConfiguration(true));
const Chrono_export = require("module_11707").Chrono;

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
