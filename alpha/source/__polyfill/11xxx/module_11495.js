// Module ID: 11495
// Function ID: 11496
// Dependencies: [11411, 11369, 11376, 11378, 11486, 11487, 11489, 11490, 11491, 11492, 11493, 11494, 11409]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11495
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11409 */;
import _mod11411 from "module_11411" /* 11411 */;
import _mod11486 from "module_11486" /* 11486 */;
import _mod11487 from "module_11487" /* 11487 */;
import _mod11489 from "module_11489" /* 11489 */;
import _mod11490 from "module_11490" /* 11490 */;
import _mod11491 from "module_11491" /* 11491 */;
import _mod11492 from "module_11492" /* 11492 */;
import _mod11493 from "module_11493" /* 11493 */;
import _mod11494 from "module_11494" /* 11494 */;
import { Chrono } from "module_11369" /* 11369 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11487.default(), , , , ];
  new module_11487.default();
  items[1] = new module_11490.default();
  new module_11490.default();
  items[2] = new module_11492.default();
  new module_11492.default();
  items[3] = new module_11491.default();
  new module_11491.default();
  items[4] = new module_11489.default();
  new module_11489.default();
  items1 = [new module_11493.default(), ];
  new module_11493.default();
  items1[1] = new module_11494.default();
  new module_11494.default();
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
  const _default = new module_11486.default();
  unshift(_default);
  return tmp;
}
const module_11411 = fn(_mod11411);
const module_11486 = fn(_mod11486);
const module_11487 = fn(_mod11487);
const module_11489 = fn(_mod11489);
const module_11490 = fn(_mod11490);
const module_11491 = fn(_mod11491);
const module_11492 = fn(_mod11492);
const module_11493 = fn(_mod11493);
const module_11494 = fn(_mod11494);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11486.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11486.default();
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
export const hant = chrono;
export const casual = chrono2;
export const strict = chrono1;
