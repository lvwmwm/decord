// Module ID: 11832
// Function ID: 11833
// Dependencies: [11748, 11706, 11713, 11715, 11823, 11824, 11826, 11827, 11828, 11829, 11830, 11831, 11746]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11832
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11746 */;
import _mod11748 from "module_11748" /* 11748 */;
import _mod11823 from "module_11823" /* 11823 */;
import _mod11824 from "module_11824" /* 11824 */;
import _mod11826 from "module_11826" /* 11826 */;
import _mod11827 from "module_11827" /* 11827 */;
import _mod11828 from "module_11828" /* 11828 */;
import _mod11829 from "module_11829" /* 11829 */;
import _mod11830 from "module_11830" /* 11830 */;
import _mod11831 from "module_11831" /* 11831 */;
import { Chrono } from "module_11706" /* 11706 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11824.default(), , , , ];
  new module_11824.default();
  items[1] = new module_11827.default();
  new module_11827.default();
  items[2] = new module_11829.default();
  new module_11829.default();
  items[3] = new module_11828.default();
  new module_11828.default();
  items[4] = new module_11826.default();
  new module_11826.default();
  items1 = [new module_11830.default(), ];
  new module_11830.default();
  items1[1] = new module_11831.default();
  new module_11831.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11748.default));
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
  const _default = new module_11823.default();
  unshift(_default);
  return tmp;
}
const module_11748 = fn(_mod11748);
const module_11823 = fn(_mod11823);
const module_11824 = fn(_mod11824);
const module_11826 = fn(_mod11826);
const module_11827 = fn(_mod11827);
const module_11828 = fn(_mod11828);
const module_11829 = fn(_mod11829);
const module_11830 = fn(_mod11830);
const module_11831 = fn(_mod11831);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11823.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11823.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11706").Chrono(createConfiguration());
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
export const hant = chrono;
export const casual = chrono2;
export const strict = chrono1;
