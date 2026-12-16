// Module ID: 11486
// Function ID: 11487
// Dependencies: [11401, 11359, 11366, 11368, 11487, 11470, 11472, 11473, 11474, 11475, 11488, 11489, 11399]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11486
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11399 */;
import _mod11401 from "module_11401" /* 11401 */;
import _mod11470 from "module_11470" /* 11470 */;
import _mod11472 from "module_11472" /* 11472 */;
import _mod11473 from "module_11473" /* 11473 */;
import _mod11474 from "module_11474" /* 11474 */;
import _mod11475 from "module_11475" /* 11475 */;
import _mod11487 from "module_11487" /* 11487 */;
import _mod11488 from "module_11488" /* 11488 */;
import _mod11489 from "module_11489" /* 11489 */;
import { Chrono } from "module_11359" /* 11359 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11470.default(), , , , ];
  new module_11470.default();
  items[1] = new module_11473.default();
  new module_11473.default();
  items[2] = new module_11475.default();
  new module_11475.default();
  items[3] = new module_11474.default();
  new module_11474.default();
  items[4] = new module_11472.default();
  new module_11472.default();
  items1 = [new module_11488.default(), ];
  new module_11488.default();
  items1[1] = new module_11489.default();
  new module_11489.default();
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
  const _default = new module_11487.default();
  unshift(_default);
  return tmp;
}
const module_11401 = fn(_mod11401);
const module_11487 = fn(_mod11487);
const module_11470 = fn(_mod11470);
const module_11472 = fn(_mod11472);
const module_11473 = fn(_mod11473);
const module_11474 = fn(_mod11474);
const module_11475 = fn(_mod11475);
const module_11488 = fn(_mod11488);
const module_11489 = fn(_mod11489);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11487.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11487.default();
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
export const hans = chrono;
export const casual = chrono2;
export const strict = chrono1;
