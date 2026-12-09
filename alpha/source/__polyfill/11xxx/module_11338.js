// Module ID: 11338
// Function ID: 11339
// Dependencies: [11253, 11211, 11218, 11220, 11339, 11322, 11324, 11325, 11326, 11327, 11340, 11341, 11251]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11338
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11251 */;
import _mod11253 from "module_11253" /* 11253 */;
import _mod11322 from "module_11322" /* 11322 */;
import _mod11324 from "module_11324" /* 11324 */;
import _mod11325 from "module_11325" /* 11325 */;
import _mod11326 from "module_11326" /* 11326 */;
import _mod11327 from "module_11327" /* 11327 */;
import _mod11339 from "module_11339" /* 11339 */;
import _mod11340 from "module_11340" /* 11340 */;
import _mod11341 from "module_11341" /* 11341 */;
import { Chrono } from "module_11211" /* 11211 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11322.default(), , , , ];
  new module_11322.default();
  items[1] = new module_11325.default();
  new module_11325.default();
  items[2] = new module_11327.default();
  new module_11327.default();
  items[3] = new module_11326.default();
  new module_11326.default();
  items[4] = new module_11324.default();
  new module_11324.default();
  items1 = [new module_11340.default(), ];
  new module_11340.default();
  items1[1] = new module_11341.default();
  new module_11341.default();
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
  const _default = new module_11339.default();
  unshift(_default);
  return tmp;
}
const module_11253 = fn(_mod11253);
const module_11339 = fn(_mod11339);
const module_11322 = fn(_mod11322);
const module_11324 = fn(_mod11324);
const module_11325 = fn(_mod11325);
const module_11326 = fn(_mod11326);
const module_11327 = fn(_mod11327);
const module_11340 = fn(_mod11340);
const module_11341 = fn(_mod11341);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11339.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11339.default();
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
export const hans = chrono;
export const casual = chrono2;
export const strict = chrono1;
