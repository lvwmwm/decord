// Module ID: 11496
// Function ID: 11497
// Dependencies: [11411, 11369, 11376, 11378, 11497, 11480, 11482, 11483, 11484, 11485, 11498, 11499, 11409]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11496
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11409 */;
import _mod11411 from "module_11411" /* 11411 */;
import _mod11480 from "module_11480" /* 11480 */;
import _mod11482 from "module_11482" /* 11482 */;
import _mod11483 from "module_11483" /* 11483 */;
import _mod11484 from "module_11484" /* 11484 */;
import _mod11485 from "module_11485" /* 11485 */;
import _mod11497 from "module_11497" /* 11497 */;
import _mod11498 from "module_11498" /* 11498 */;
import _mod11499 from "module_11499" /* 11499 */;
import { Chrono } from "module_11369" /* 11369 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11480.default(), , , , ];
  new module_11480.default();
  items[1] = new module_11483.default();
  new module_11483.default();
  items[2] = new module_11485.default();
  new module_11485.default();
  items[3] = new module_11484.default();
  new module_11484.default();
  items[4] = new module_11482.default();
  new module_11482.default();
  items1 = [new module_11498.default(), ];
  new module_11498.default();
  items1[1] = new module_11499.default();
  new module_11499.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11411.default));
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
  const _default = new module_11497.default();
  unshift(_default);
  return tmp;
}
const module_11411 = fn(_mod11411);
const module_11497 = fn(_mod11497);
const module_11480 = fn(_mod11480);
const module_11482 = fn(_mod11482);
const module_11483 = fn(_mod11483);
const module_11484 = fn(_mod11484);
const module_11485 = fn(_mod11485);
const module_11498 = fn(_mod11498);
const module_11499 = fn(_mod11499);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11497.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11497.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11369").Chrono(createConfiguration());
const Chrono_export = require("module_11369").Chrono;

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
