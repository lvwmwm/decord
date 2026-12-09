// Module ID: 11337
// Function ID: 11338
// Dependencies: [11253, 11211, 11218, 11220, 11328, 11329, 11331, 11332, 11333, 11334, 11335, 11336, 11251]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11337
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11251 */;
import _mod11253 from "module_11253" /* 11253 */;
import _mod11328 from "module_11328" /* 11328 */;
import _mod11329 from "module_11329" /* 11329 */;
import _mod11331 from "module_11331" /* 11331 */;
import _mod11332 from "module_11332" /* 11332 */;
import _mod11333 from "module_11333" /* 11333 */;
import _mod11334 from "module_11334" /* 11334 */;
import _mod11335 from "module_11335" /* 11335 */;
import _mod11336 from "module_11336" /* 11336 */;
import { Chrono } from "module_11211" /* 11211 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11329.default(), , , , ];
  new module_11329.default();
  items[1] = new module_11332.default();
  new module_11332.default();
  items[2] = new module_11334.default();
  new module_11334.default();
  items[3] = new module_11333.default();
  new module_11333.default();
  items[4] = new module_11331.default();
  new module_11331.default();
  items1 = [new module_11335.default(), ];
  new module_11335.default();
  items1[1] = new module_11336.default();
  new module_11336.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11253.default));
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
  const _default = new module_11328.default();
  unshift(_default);
  return tmp;
}
const module_11253 = fn(_mod11253);
const module_11328 = fn(_mod11328);
const module_11329 = fn(_mod11329);
const module_11331 = fn(_mod11331);
const module_11332 = fn(_mod11332);
const module_11333 = fn(_mod11333);
const module_11334 = fn(_mod11334);
const module_11335 = fn(_mod11335);
const module_11336 = fn(_mod11336);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11328.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11328.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11211").Chrono(createConfiguration());
const Chrono_export = require("module_11211").Chrono;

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
