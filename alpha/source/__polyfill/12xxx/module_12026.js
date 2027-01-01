// Module ID: 12026
// Function ID: 12027
// Dependencies: [11941, 11899, 11906, 11908, 12027, 12010, 12012, 12013, 12014, 12015, 12028, 12029, 11939]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12026
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11939 */;
import _mod11941 from "module_11941" /* 11941 */;
import _mod12010 from "module_12010" /* 12010 */;
import _mod12012 from "module_12012" /* 12012 */;
import _mod12013 from "module_12013" /* 12013 */;
import _mod12014 from "module_12014" /* 12014 */;
import _mod12015 from "module_12015" /* 12015 */;
import _mod12027 from "module_12027" /* 12027 */;
import _mod12028 from "module_12028" /* 12028 */;
import _mod12029 from "module_12029" /* 12029 */;
import { Chrono } from "module_11899" /* 11899 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_12010.default(), , , , ];
  new module_12010.default();
  items[1] = new module_12013.default();
  new module_12013.default();
  items[2] = new module_12015.default();
  new module_12015.default();
  items[3] = new module_12014.default();
  new module_12014.default();
  items[4] = new module_12012.default();
  new module_12012.default();
  items1 = [new module_12028.default(), ];
  new module_12028.default();
  items1[1] = new module_12029.default();
  new module_12029.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11941.default));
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
  const _default = new module_12027.default();
  unshift(_default);
  return tmp;
}
const module_11941 = fn(_mod11941);
const module_12027 = fn(_mod12027);
const module_12010 = fn(_mod12010);
const module_12012 = fn(_mod12012);
const module_12013 = fn(_mod12013);
const module_12014 = fn(_mod12014);
const module_12015 = fn(_mod12015);
const module_12028 = fn(_mod12028);
const module_12029 = fn(_mod12029);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12027.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_12027.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11899").Chrono(createConfiguration());
const Chrono_export = require("module_11899").Chrono;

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
