// Module ID: 11061
// Function ID: 11062
// Dependencies: [10977, 10935, 10942, 10944, 11052, 11053, 11055, 11056, 11057, 11058, 11059, 11060, 10975]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11061
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10975 */;
import _mod10977 from "module_10977" /* 10977 */;
import _mod11052 from "module_11052" /* 11052 */;
import _mod11053 from "module_11053" /* 11053 */;
import _mod11055 from "module_11055" /* 11055 */;
import _mod11056 from "module_11056" /* 11056 */;
import _mod11057 from "module_11057" /* 11057 */;
import _mod11058 from "module_11058" /* 11058 */;
import _mod11059 from "module_11059" /* 11059 */;
import _mod11060 from "module_11060" /* 11060 */;
import { Chrono } from "module_10935" /* 10935 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11053.default(), , , , ];
  new module_11053.default();
  items[1] = new module_11056.default();
  new module_11056.default();
  items[2] = new module_11058.default();
  new module_11058.default();
  items[3] = new module_11057.default();
  new module_11057.default();
  items[4] = new module_11055.default();
  new module_11055.default();
  items1 = [new module_11059.default(), ];
  new module_11059.default();
  items1[1] = new module_11060.default();
  new module_11060.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_10977.default));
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
  const _default = new module_11052.default();
  unshift(_default);
  return tmp;
}
const module_10977 = fn(_mod10977);
const module_11052 = fn(_mod11052);
const module_11053 = fn(_mod11053);
const module_11055 = fn(_mod11055);
const module_11056 = fn(_mod11056);
const module_11057 = fn(_mod11057);
const module_11058 = fn(_mod11058);
const module_11059 = fn(_mod11059);
const module_11060 = fn(_mod11060);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11052.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11052.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_10935").Chrono(createConfiguration());
const Chrono_export = require("module_10935").Chrono;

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
