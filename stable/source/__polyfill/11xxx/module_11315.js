// Module ID: 11315
// Function ID: 11316
// Dependencies: [11316, 11318, 11320, 11321, 11322, 11323, 11324, 11325, 11326, 11327, 11328, 11184, 11191, 11193, 11217, 11329, 11224]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11315
import _mod11217 from "module_11217" /* 11217 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11224 */;
import _mod11316 from "module_11316" /* 11316 */;
import _mod11318 from "module_11318" /* 11318 */;
import _mod11320 from "module_11320" /* 11320 */;
import _mod11321 from "module_11321" /* 11321 */;
import _mod11322 from "module_11322" /* 11322 */;
import _mod11323 from "module_11323" /* 11323 */;
import _mod11324 from "module_11324" /* 11324 */;
import _mod11325 from "module_11325" /* 11325 */;
import _mod11326 from "module_11326" /* 11326 */;
import _mod11327 from "module_11327" /* 11327 */;
import _mod11328 from "module_11328" /* 11328 */;
import _mod11329 from "module_11329" /* 11329 */;
import { Chrono } from "module_11184" /* 11184 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11217.default(true), , , , , ];
  new module_11217.default(true);
  items[1] = new module_11316.default();
  new module_11316.default();
  items[2] = new module_11318.default();
  new module_11318.default();
  items[3] = new module_11327.default();
  new module_11327.default();
  items[4] = new module_11321.default(flag);
  new module_11321.default(flag);
  items[5] = new module_11322.default();
  new module_11322.default();
  items1 = [new module_11324.default(), ];
  new module_11324.default();
  items1[1] = new module_11323.default();
  new module_11323.default();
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
  const _default = new module_11325.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11326.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11320.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11328.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11329.default();
  unshift5(_default4);
  return tmp;
}
const module_11316 = fn(_mod11316);
const module_11318 = fn(_mod11318);
const module_11320 = fn(_mod11320);
const module_11321 = fn(_mod11321);
const module_11322 = fn(_mod11322);
const module_11323 = fn(_mod11323);
const module_11324 = fn(_mod11324);
const module_11325 = fn(_mod11325);
const module_11326 = fn(_mod11326);
const module_11327 = fn(_mod11327);
const module_11328 = fn(_mod11328);
const module_11217 = fn(_mod11217);
const module_11329 = fn(_mod11329);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11325.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11326.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11320.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11328.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11329.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11184").Chrono(createConfiguration(true));
const Chrono_export = require("module_11184").Chrono;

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
