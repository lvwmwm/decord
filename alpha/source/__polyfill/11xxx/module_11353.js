// Module ID: 11353
// Function ID: 11354
// Dependencies: [11354, 11356, 11357, 11358, 11359, 11360, 11361, 11281, 11288, 11290, 11362, 11363, 11327, 11321]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11353
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11321 */;
import _mod11327 from "module_11327" /* 11327 */;
import _mod11354 from "module_11354" /* 11354 */;
import _mod11356 from "module_11356" /* 11356 */;
import _mod11357 from "module_11357" /* 11357 */;
import _mod11358 from "module_11358" /* 11358 */;
import _mod11359 from "module_11359" /* 11359 */;
import _mod11360 from "module_11360" /* 11360 */;
import _mod11361 from "module_11361" /* 11361 */;
import _mod11362 from "module_11362" /* 11362 */;
import _mod11363 from "module_11363" /* 11363 */;
import { Chrono } from "module_11281" /* 11281 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11354.default(), , , , ];
  new module_11354.default();
  items[1] = new module_11358.default();
  new module_11358.default();
  items[2] = new module_11363.default();
  new module_11363.default();
  items[3] = new module_11359.default();
  new module_11359.default();
  items[4] = new module_11360.default();
  new module_11360.default();
  items1 = [new module_11362.default(), , ];
  new module_11362.default();
  items1[1] = new module_11361.default();
  new module_11361.default();
  items1[2] = new module_11356.default();
  new module_11356.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11327.default));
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
  const _default = new module_11357.default();
  unshift(_default);
  return tmp;
}
const module_11354 = fn(_mod11354);
const module_11356 = fn(_mod11356);
const module_11357 = fn(_mod11357);
const module_11358 = fn(_mod11358);
const module_11359 = fn(_mod11359);
const module_11360 = fn(_mod11360);
const module_11361 = fn(_mod11361);
const module_11362 = fn(_mod11362);
const module_11363 = fn(_mod11363);
const module_11327 = fn(_mod11327);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11357.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11281").Chrono(createConfiguration(true));
const Chrono_export = require("module_11281").Chrono;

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
