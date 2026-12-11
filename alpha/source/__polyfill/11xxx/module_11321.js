// Module ID: 11321
// Function ID: 11322
// Dependencies: [11322, 11324, 11325, 11326, 11327, 11328, 11329, 11249, 11256, 11258, 11330, 11331, 11295, 11289]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11321
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11289 */;
import _mod11295 from "module_11295" /* 11295 */;
import _mod11322 from "module_11322" /* 11322 */;
import _mod11324 from "module_11324" /* 11324 */;
import _mod11325 from "module_11325" /* 11325 */;
import _mod11326 from "module_11326" /* 11326 */;
import _mod11327 from "module_11327" /* 11327 */;
import _mod11328 from "module_11328" /* 11328 */;
import _mod11329 from "module_11329" /* 11329 */;
import _mod11330 from "module_11330" /* 11330 */;
import _mod11331 from "module_11331" /* 11331 */;
import { Chrono } from "module_11249" /* 11249 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11322.default(), , , , ];
  new module_11322.default();
  items[1] = new module_11326.default();
  new module_11326.default();
  items[2] = new module_11331.default();
  new module_11331.default();
  items[3] = new module_11327.default();
  new module_11327.default();
  items[4] = new module_11328.default();
  new module_11328.default();
  items1 = [new module_11330.default(), , ];
  new module_11330.default();
  items1[1] = new module_11329.default();
  new module_11329.default();
  items1[2] = new module_11324.default();
  new module_11324.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11295.default));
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
  const _default = new module_11325.default();
  unshift(_default);
  return tmp;
}
const module_11322 = fn(_mod11322);
const module_11324 = fn(_mod11324);
const module_11325 = fn(_mod11325);
const module_11326 = fn(_mod11326);
const module_11327 = fn(_mod11327);
const module_11328 = fn(_mod11328);
const module_11329 = fn(_mod11329);
const module_11330 = fn(_mod11330);
const module_11331 = fn(_mod11331);
const module_11295 = fn(_mod11295);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11325.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11249").Chrono(createConfiguration(true));
const Chrono_export = require("module_11249").Chrono;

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
