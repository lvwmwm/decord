// Module ID: 11271
// Function ID: 11272
// Dependencies: [11187, 11145, 11152, 11154, 11262, 11263, 11265, 11266, 11267, 11268, 11269, 11270, 11185]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11271
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11185 */;
import _mod11187 from "module_11187" /* 11187 */;
import _mod11262 from "module_11262" /* 11262 */;
import _mod11263 from "module_11263" /* 11263 */;
import _mod11265 from "module_11265" /* 11265 */;
import _mod11266 from "module_11266" /* 11266 */;
import _mod11267 from "module_11267" /* 11267 */;
import _mod11268 from "module_11268" /* 11268 */;
import _mod11269 from "module_11269" /* 11269 */;
import _mod11270 from "module_11270" /* 11270 */;
import { Chrono } from "module_11145" /* 11145 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11263.default(), , , , ];
  new module_11263.default();
  items[1] = new module_11266.default();
  new module_11266.default();
  items[2] = new module_11268.default();
  new module_11268.default();
  items[3] = new module_11267.default();
  new module_11267.default();
  items[4] = new module_11265.default();
  new module_11265.default();
  items1 = [new module_11269.default(), ];
  new module_11269.default();
  items1[1] = new module_11270.default();
  new module_11270.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11187.default));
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
  const _default = new module_11262.default();
  unshift(_default);
  return tmp;
}
const module_11187 = fn(_mod11187);
const module_11262 = fn(_mod11262);
const module_11263 = fn(_mod11263);
const module_11265 = fn(_mod11265);
const module_11266 = fn(_mod11266);
const module_11267 = fn(_mod11267);
const module_11268 = fn(_mod11268);
const module_11269 = fn(_mod11269);
const module_11270 = fn(_mod11270);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11262.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11262.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11145").Chrono(createConfiguration());
const Chrono_export = require("module_11145").Chrono;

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
