// Module ID: 11408
// Function ID: 11409
// Dependencies: [11323, 11281, 11288, 11290, 11409, 11392, 11394, 11395, 11396, 11397, 11410, 11411, 11321]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11408
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11321 */;
import _mod11323 from "module_11323" /* 11323 */;
import _mod11392 from "module_11392" /* 11392 */;
import _mod11394 from "module_11394" /* 11394 */;
import _mod11395 from "module_11395" /* 11395 */;
import _mod11396 from "module_11396" /* 11396 */;
import _mod11397 from "module_11397" /* 11397 */;
import _mod11409 from "module_11409" /* 11409 */;
import _mod11410 from "module_11410" /* 11410 */;
import _mod11411 from "module_11411" /* 11411 */;
import { Chrono } from "module_11281" /* 11281 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11392.default(), , , , ];
  new module_11392.default();
  items[1] = new module_11395.default();
  new module_11395.default();
  items[2] = new module_11397.default();
  new module_11397.default();
  items[3] = new module_11396.default();
  new module_11396.default();
  items[4] = new module_11394.default();
  new module_11394.default();
  items1 = [new module_11410.default(), ];
  new module_11410.default();
  items1[1] = new module_11411.default();
  new module_11411.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11323.default));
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
  const _default = new module_11409.default();
  unshift(_default);
  return tmp;
}
const module_11323 = fn(_mod11323);
const module_11409 = fn(_mod11409);
const module_11392 = fn(_mod11392);
const module_11394 = fn(_mod11394);
const module_11395 = fn(_mod11395);
const module_11396 = fn(_mod11396);
const module_11397 = fn(_mod11397);
const module_11410 = fn(_mod11410);
const module_11411 = fn(_mod11411);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11409.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11409.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11281").Chrono(createConfiguration());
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
export const hans = chrono;
export const casual = chrono2;
export const strict = chrono1;
