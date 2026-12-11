// Module ID: 11405
// Function ID: 11406
// Dependencies: [11406, 11408, 11410, 11411, 11412, 11413, 11414, 11415, 11416, 11417, 11418, 11249, 11256, 11258, 11282, 11419, 11294, 11289]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11405
import _mod11282 from "module_11282" /* 11282 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11289 */;
import _mod11294 from "module_11294" /* 11294 */;
import _mod11406 from "module_11406" /* 11406 */;
import _mod11408 from "module_11408" /* 11408 */;
import _mod11410 from "module_11410" /* 11410 */;
import _mod11411 from "module_11411" /* 11411 */;
import _mod11412 from "module_11412" /* 11412 */;
import _mod11413 from "module_11413" /* 11413 */;
import _mod11414 from "module_11414" /* 11414 */;
import _mod11415 from "module_11415" /* 11415 */;
import _mod11416 from "module_11416" /* 11416 */;
import _mod11417 from "module_11417" /* 11417 */;
import _mod11418 from "module_11418" /* 11418 */;
import _mod11419 from "module_11419" /* 11419 */;
import { Chrono } from "module_11249" /* 11249 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11294.default(), , , , , , ];
  new module_11294.default();
  items[1] = new module_11282.default(true);
  new module_11282.default(true);
  items[2] = new module_11406.default();
  new module_11406.default();
  items[3] = new module_11408.default();
  new module_11408.default();
  items[4] = new module_11417.default();
  new module_11417.default();
  items[5] = new module_11411.default(flag);
  new module_11411.default(flag);
  items[6] = new module_11412.default();
  new module_11412.default();
  items1 = [new module_11414.default(), ];
  new module_11414.default();
  items1[1] = new module_11413.default();
  new module_11413.default();
  return includeCommonConfiguration(obj, flag);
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
  const _default = new module_11415.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11416.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11410.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11418.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11419.default();
  unshift5(_default4);
  return tmp;
}
const module_11406 = fn(_mod11406);
const module_11408 = fn(_mod11408);
const module_11410 = fn(_mod11410);
const module_11411 = fn(_mod11411);
const module_11412 = fn(_mod11412);
const module_11413 = fn(_mod11413);
const module_11414 = fn(_mod11414);
const module_11415 = fn(_mod11415);
const module_11416 = fn(_mod11416);
const module_11417 = fn(_mod11417);
const module_11418 = fn(_mod11418);
const module_11282 = fn(_mod11282);
const module_11419 = fn(_mod11419);
const module_11294 = fn(_mod11294);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11415.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11416.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11410.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11418.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11419.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11249").Chrono(createConfiguration(true));
const Chrono_export = require("module_11249").Chrono;

export { createCasualConfiguration };
export { createConfiguration };
export function parse(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parse(arg0, arg1, arg2);
}
export function parseDate(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parseDate(arg0, arg1, arg2);
}
export { Chrono_export as Chrono };
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
