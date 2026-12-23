// Module ID: 11828
// Function ID: 11829
// Dependencies: [11743, 11701, 11708, 11710, 11829, 11812, 11814, 11815, 11816, 11817, 11830, 11831, 11741]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11828
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11741 */;
import _mod11743 from "module_11743" /* 11743 */;
import _mod11812 from "module_11812" /* 11812 */;
import _mod11814 from "module_11814" /* 11814 */;
import _mod11815 from "module_11815" /* 11815 */;
import _mod11816 from "module_11816" /* 11816 */;
import _mod11817 from "module_11817" /* 11817 */;
import _mod11829 from "module_11829" /* 11829 */;
import _mod11830 from "module_11830" /* 11830 */;
import _mod11831 from "module_11831" /* 11831 */;
import { Chrono } from "module_11701" /* 11701 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11812.default(), , , , ];
  new module_11812.default();
  items[1] = new module_11815.default();
  new module_11815.default();
  items[2] = new module_11817.default();
  new module_11817.default();
  items[3] = new module_11816.default();
  new module_11816.default();
  items[4] = new module_11814.default();
  new module_11814.default();
  items1 = [new module_11830.default(), ];
  new module_11830.default();
  items1[1] = new module_11831.default();
  new module_11831.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11743.default));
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
  const _default = new module_11829.default();
  unshift(_default);
  return tmp;
}
const module_11743 = fn(_mod11743);
const module_11829 = fn(_mod11829);
const module_11812 = fn(_mod11812);
const module_11814 = fn(_mod11814);
const module_11815 = fn(_mod11815);
const module_11816 = fn(_mod11816);
const module_11817 = fn(_mod11817);
const module_11830 = fn(_mod11830);
const module_11831 = fn(_mod11831);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11829.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11829.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11701").Chrono(createConfiguration());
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
export const hans = chrono;
export const casual = chrono2;
export const strict = chrono1;
