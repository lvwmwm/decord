// Module ID: 11485
// Function ID: 11486
// Dependencies: [11401, 11359, 11366, 11368, 11476, 11477, 11479, 11480, 11481, 11482, 11483, 11484, 11399]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11485
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11399 */;
import _mod11401 from "module_11401" /* 11401 */;
import _mod11476 from "module_11476" /* 11476 */;
import _mod11477 from "module_11477" /* 11477 */;
import _mod11479 from "module_11479" /* 11479 */;
import _mod11480 from "module_11480" /* 11480 */;
import _mod11481 from "module_11481" /* 11481 */;
import _mod11482 from "module_11482" /* 11482 */;
import _mod11483 from "module_11483" /* 11483 */;
import _mod11484 from "module_11484" /* 11484 */;
import { Chrono } from "module_11359" /* 11359 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11477.default(), , , , ];
  new module_11477.default();
  items[1] = new module_11480.default();
  new module_11480.default();
  items[2] = new module_11482.default();
  new module_11482.default();
  items[3] = new module_11481.default();
  new module_11481.default();
  items[4] = new module_11479.default();
  new module_11479.default();
  items1 = [new module_11483.default(), ];
  new module_11483.default();
  items1[1] = new module_11484.default();
  new module_11484.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11401.default));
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
  const _default = new module_11476.default();
  unshift(_default);
  return tmp;
}
const module_11401 = fn(_mod11401);
const module_11476 = fn(_mod11476);
const module_11477 = fn(_mod11477);
const module_11479 = fn(_mod11479);
const module_11480 = fn(_mod11480);
const module_11481 = fn(_mod11481);
const module_11482 = fn(_mod11482);
const module_11483 = fn(_mod11483);
const module_11484 = fn(_mod11484);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11476.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11476.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11359").Chrono(createConfiguration());
const Chrono_export = require("module_11359").Chrono;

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
