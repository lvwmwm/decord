// Module ID: 11346
// Function ID: 11347
// Dependencies: [11347, 11349, 11350, 11351, 11352, 11353, 11354, 11274, 11281, 11283, 11355, 11356, 11320, 11314]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11346
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11314 */;
import _mod11320 from "module_11320" /* 11320 */;
import _mod11347 from "module_11347" /* 11347 */;
import _mod11349 from "module_11349" /* 11349 */;
import _mod11350 from "module_11350" /* 11350 */;
import _mod11351 from "module_11351" /* 11351 */;
import _mod11352 from "module_11352" /* 11352 */;
import _mod11353 from "module_11353" /* 11353 */;
import _mod11354 from "module_11354" /* 11354 */;
import _mod11355 from "module_11355" /* 11355 */;
import _mod11356 from "module_11356" /* 11356 */;
import { Chrono } from "module_11274" /* 11274 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11347.default(), , , , ];
  new module_11347.default();
  items[1] = new module_11351.default();
  new module_11351.default();
  items[2] = new module_11356.default();
  new module_11356.default();
  items[3] = new module_11352.default();
  new module_11352.default();
  items[4] = new module_11353.default();
  new module_11353.default();
  items1 = [new module_11355.default(), , ];
  new module_11355.default();
  items1[1] = new module_11354.default();
  new module_11354.default();
  items1[2] = new module_11349.default();
  new module_11349.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11320.default));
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
  const _default = new module_11350.default();
  unshift(_default);
  return tmp;
}
const module_11347 = fn(_mod11347);
const module_11349 = fn(_mod11349);
const module_11350 = fn(_mod11350);
const module_11351 = fn(_mod11351);
const module_11352 = fn(_mod11352);
const module_11353 = fn(_mod11353);
const module_11354 = fn(_mod11354);
const module_11355 = fn(_mod11355);
const module_11356 = fn(_mod11356);
const module_11320 = fn(_mod11320);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11350.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11274").Chrono(createConfiguration(true));
const Chrono_export = require("module_11274").Chrono;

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
