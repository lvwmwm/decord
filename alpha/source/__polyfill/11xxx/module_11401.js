// Module ID: 11401
// Function ID: 11402
// Dependencies: [11316, 11274, 11281, 11283, 11402, 11385, 11387, 11388, 11389, 11390, 11403, 11404, 11314]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11401
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11314 */;
import _mod11316 from "module_11316" /* 11316 */;
import _mod11385 from "module_11385" /* 11385 */;
import _mod11387 from "module_11387" /* 11387 */;
import _mod11388 from "module_11388" /* 11388 */;
import _mod11389 from "module_11389" /* 11389 */;
import _mod11390 from "module_11390" /* 11390 */;
import _mod11402 from "module_11402" /* 11402 */;
import _mod11403 from "module_11403" /* 11403 */;
import _mod11404 from "module_11404" /* 11404 */;
import { Chrono } from "module_11274" /* 11274 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11385.default(), , , , ];
  new module_11385.default();
  items[1] = new module_11388.default();
  new module_11388.default();
  items[2] = new module_11390.default();
  new module_11390.default();
  items[3] = new module_11389.default();
  new module_11389.default();
  items[4] = new module_11387.default();
  new module_11387.default();
  items1 = [new module_11403.default(), ];
  new module_11403.default();
  items1[1] = new module_11404.default();
  new module_11404.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11316.default));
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
  const _default = new module_11402.default();
  unshift(_default);
  return tmp;
}
const module_11316 = fn(_mod11316);
const module_11402 = fn(_mod11402);
const module_11385 = fn(_mod11385);
const module_11387 = fn(_mod11387);
const module_11388 = fn(_mod11388);
const module_11389 = fn(_mod11389);
const module_11390 = fn(_mod11390);
const module_11403 = fn(_mod11403);
const module_11404 = fn(_mod11404);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11402.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11402.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11274").Chrono(createConfiguration());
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
export const hans = chrono;
export const casual = chrono2;
export const strict = chrono1;
