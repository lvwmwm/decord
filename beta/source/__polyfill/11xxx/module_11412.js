// Module ID: 11412
// Function ID: 11413
// Dependencies: [11413, 11415, 11417, 11418, 11419, 11420, 11421, 11422, 11423, 11424, 11425, 11281, 11288, 11290, 11314, 11426, 11321]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11412
import _mod11314 from "module_11314" /* 11314 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11321 */;
import _mod11413 from "module_11413" /* 11413 */;
import _mod11415 from "module_11415" /* 11415 */;
import _mod11417 from "module_11417" /* 11417 */;
import _mod11418 from "module_11418" /* 11418 */;
import _mod11419 from "module_11419" /* 11419 */;
import _mod11420 from "module_11420" /* 11420 */;
import _mod11421 from "module_11421" /* 11421 */;
import _mod11422 from "module_11422" /* 11422 */;
import _mod11423 from "module_11423" /* 11423 */;
import _mod11424 from "module_11424" /* 11424 */;
import _mod11425 from "module_11425" /* 11425 */;
import _mod11426 from "module_11426" /* 11426 */;
import { Chrono } from "module_11281" /* 11281 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11314.default(true), , , , , ];
  new module_11314.default(true);
  items[1] = new module_11413.default();
  new module_11413.default();
  items[2] = new module_11415.default();
  new module_11415.default();
  items[3] = new module_11424.default();
  new module_11424.default();
  items[4] = new module_11418.default(flag);
  new module_11418.default(flag);
  items[5] = new module_11419.default();
  new module_11419.default();
  items1 = [new module_11421.default(), ];
  new module_11421.default();
  items1[1] = new module_11420.default();
  new module_11420.default();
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
  const _default = new module_11422.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11423.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11417.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11425.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11426.default();
  unshift5(_default4);
  return tmp;
}
const module_11413 = fn(_mod11413);
const module_11415 = fn(_mod11415);
const module_11417 = fn(_mod11417);
const module_11418 = fn(_mod11418);
const module_11419 = fn(_mod11419);
const module_11420 = fn(_mod11420);
const module_11421 = fn(_mod11421);
const module_11422 = fn(_mod11422);
const module_11423 = fn(_mod11423);
const module_11424 = fn(_mod11424);
const module_11425 = fn(_mod11425);
const module_11314 = fn(_mod11314);
const module_11426 = fn(_mod11426);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11422.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11423.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11417.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11425.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11426.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11281").Chrono(createConfiguration(true));
const Chrono_export = require("module_11281").Chrono;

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
