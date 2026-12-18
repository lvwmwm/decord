// Module ID: 11462
// Function ID: 11463
// Dependencies: [11463, 11465, 11466, 11467, 11468, 11469, 11470, 11390, 11397, 11399, 11471, 11472, 11436, 11430]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11462
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11430 */;
import _mod11436 from "module_11436" /* 11436 */;
import _mod11463 from "module_11463" /* 11463 */;
import _mod11465 from "module_11465" /* 11465 */;
import _mod11466 from "module_11466" /* 11466 */;
import _mod11467 from "module_11467" /* 11467 */;
import _mod11468 from "module_11468" /* 11468 */;
import _mod11469 from "module_11469" /* 11469 */;
import _mod11470 from "module_11470" /* 11470 */;
import _mod11471 from "module_11471" /* 11471 */;
import _mod11472 from "module_11472" /* 11472 */;
import { Chrono } from "module_11390" /* 11390 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11463.default(), , , , ];
  new module_11463.default();
  items[1] = new module_11467.default();
  new module_11467.default();
  items[2] = new module_11472.default();
  new module_11472.default();
  items[3] = new module_11468.default();
  new module_11468.default();
  items[4] = new module_11469.default();
  new module_11469.default();
  items1 = [new module_11471.default(), , ];
  new module_11471.default();
  items1[1] = new module_11470.default();
  new module_11470.default();
  items1[2] = new module_11465.default();
  new module_11465.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11436.default));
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
  const _default = new module_11466.default();
  unshift(_default);
  return tmp;
}
const module_11463 = fn(_mod11463);
const module_11465 = fn(_mod11465);
const module_11466 = fn(_mod11466);
const module_11467 = fn(_mod11467);
const module_11468 = fn(_mod11468);
const module_11469 = fn(_mod11469);
const module_11470 = fn(_mod11470);
const module_11471 = fn(_mod11471);
const module_11472 = fn(_mod11472);
const module_11436 = fn(_mod11436);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11466.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11390").Chrono(createConfiguration(true));
const Chrono_export = require("module_11390").Chrono;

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
