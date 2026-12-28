// Module ID: 11779
// Function ID: 11780
// Dependencies: [11780, 11782, 11783, 11784, 11785, 11786, 11787, 11707, 11714, 11716, 11788, 11789, 11753, 11747]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11779
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11747 */;
import _mod11753 from "module_11753" /* 11753 */;
import _mod11780 from "module_11780" /* 11780 */;
import _mod11782 from "module_11782" /* 11782 */;
import _mod11783 from "module_11783" /* 11783 */;
import _mod11784 from "module_11784" /* 11784 */;
import _mod11785 from "module_11785" /* 11785 */;
import _mod11786 from "module_11786" /* 11786 */;
import _mod11787 from "module_11787" /* 11787 */;
import _mod11788 from "module_11788" /* 11788 */;
import _mod11789 from "module_11789" /* 11789 */;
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
  items = [new module_11780.default(), , , , ];
  new module_11780.default();
  items[1] = new module_11784.default();
  new module_11784.default();
  items[2] = new module_11789.default();
  new module_11789.default();
  items[3] = new module_11785.default();
  new module_11785.default();
  items[4] = new module_11786.default();
  new module_11786.default();
  items1 = [new module_11788.default(), , ];
  new module_11788.default();
  items1[1] = new module_11787.default();
  new module_11787.default();
  items1[2] = new module_11782.default();
  new module_11782.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11753.default));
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
  const _default = new module_11783.default();
  unshift(_default);
  return tmp;
}
const module_11780 = fn(_mod11780);
const module_11782 = fn(_mod11782);
const module_11783 = fn(_mod11783);
const module_11784 = fn(_mod11784);
const module_11785 = fn(_mod11785);
const module_11786 = fn(_mod11786);
const module_11787 = fn(_mod11787);
const module_11788 = fn(_mod11788);
const module_11789 = fn(_mod11789);
const module_11753 = fn(_mod11753);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11783.default();
unshift(_default);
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
