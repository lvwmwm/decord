// Module ID: 11671
// Function ID: 11672
// Dependencies: [11586, 11544, 11551, 11553, 11672, 11655, 11657, 11658, 11659, 11660, 11673, 11674, 11584]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11671
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11584 */;
import _mod11586 from "module_11586" /* 11586 */;
import _mod11655 from "module_11655" /* 11655 */;
import _mod11657 from "module_11657" /* 11657 */;
import _mod11658 from "module_11658" /* 11658 */;
import _mod11659 from "module_11659" /* 11659 */;
import _mod11660 from "module_11660" /* 11660 */;
import _mod11672 from "module_11672" /* 11672 */;
import _mod11673 from "module_11673" /* 11673 */;
import _mod11674 from "module_11674" /* 11674 */;
import { Chrono } from "module_11544" /* 11544 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11655.default(), , , , ];
  new module_11655.default();
  items[1] = new module_11658.default();
  new module_11658.default();
  items[2] = new module_11660.default();
  new module_11660.default();
  items[3] = new module_11659.default();
  new module_11659.default();
  items[4] = new module_11657.default();
  new module_11657.default();
  items1 = [new module_11673.default(), ];
  new module_11673.default();
  items1[1] = new module_11674.default();
  new module_11674.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11586.default));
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
  const _default = new module_11672.default();
  unshift(_default);
  return tmp;
}
const module_11586 = fn(_mod11586);
const module_11672 = fn(_mod11672);
const module_11655 = fn(_mod11655);
const module_11657 = fn(_mod11657);
const module_11658 = fn(_mod11658);
const module_11659 = fn(_mod11659);
const module_11660 = fn(_mod11660);
const module_11673 = fn(_mod11673);
const module_11674 = fn(_mod11674);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11672.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11672.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11544").Chrono(createConfiguration());
const Chrono_export = require("module_11544").Chrono;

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
