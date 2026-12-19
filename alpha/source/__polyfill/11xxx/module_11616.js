// Module ID: 11616
// Function ID: 11617
// Dependencies: [11617, 11619, 11620, 11621, 11622, 11623, 11624, 11544, 11551, 11553, 11625, 11626, 11590, 11584]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11616
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11584 */;
import _mod11590 from "module_11590" /* 11590 */;
import _mod11617 from "module_11617" /* 11617 */;
import _mod11619 from "module_11619" /* 11619 */;
import _mod11620 from "module_11620" /* 11620 */;
import _mod11621 from "module_11621" /* 11621 */;
import _mod11622 from "module_11622" /* 11622 */;
import _mod11623 from "module_11623" /* 11623 */;
import _mod11624 from "module_11624" /* 11624 */;
import _mod11625 from "module_11625" /* 11625 */;
import _mod11626 from "module_11626" /* 11626 */;
import { Chrono } from "module_11544" /* 11544 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11617.default(), , , , ];
  new module_11617.default();
  items[1] = new module_11621.default();
  new module_11621.default();
  items[2] = new module_11626.default();
  new module_11626.default();
  items[3] = new module_11622.default();
  new module_11622.default();
  items[4] = new module_11623.default();
  new module_11623.default();
  items1 = [new module_11625.default(), , ];
  new module_11625.default();
  items1[1] = new module_11624.default();
  new module_11624.default();
  items1[2] = new module_11619.default();
  new module_11619.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11590.default));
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
  const _default = new module_11620.default();
  unshift(_default);
  return tmp;
}
const module_11617 = fn(_mod11617);
const module_11619 = fn(_mod11619);
const module_11620 = fn(_mod11620);
const module_11621 = fn(_mod11621);
const module_11622 = fn(_mod11622);
const module_11623 = fn(_mod11623);
const module_11624 = fn(_mod11624);
const module_11625 = fn(_mod11625);
const module_11626 = fn(_mod11626);
const module_11590 = fn(_mod11590);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11620.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11544").Chrono(createConfiguration(true));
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
export const casual = chrono;
export const strict = chrono1;
