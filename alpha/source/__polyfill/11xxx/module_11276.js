// Module ID: 11276
// Function ID: 11277
// Dependencies: [11277, 11279, 11281, 11282, 11283, 11284, 11285, 11286, 11287, 11288, 11289, 11145, 11152, 11154, 11178, 11290, 11185]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11276
import _mod11178 from "module_11178" /* 11178 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11185 */;
import _mod11277 from "module_11277" /* 11277 */;
import _mod11279 from "module_11279" /* 11279 */;
import _mod11281 from "module_11281" /* 11281 */;
import _mod11282 from "module_11282" /* 11282 */;
import _mod11283 from "module_11283" /* 11283 */;
import _mod11284 from "module_11284" /* 11284 */;
import _mod11285 from "module_11285" /* 11285 */;
import _mod11286 from "module_11286" /* 11286 */;
import _mod11287 from "module_11287" /* 11287 */;
import _mod11288 from "module_11288" /* 11288 */;
import _mod11289 from "module_11289" /* 11289 */;
import _mod11290 from "module_11290" /* 11290 */;
import { Chrono } from "module_11145" /* 11145 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11178.default(true), , , , , ];
  new module_11178.default(true);
  items[1] = new module_11277.default();
  new module_11277.default();
  items[2] = new module_11279.default();
  new module_11279.default();
  items[3] = new module_11288.default();
  new module_11288.default();
  items[4] = new module_11282.default(flag);
  new module_11282.default(flag);
  items[5] = new module_11283.default();
  new module_11283.default();
  items1 = [new module_11285.default(), ];
  new module_11285.default();
  items1[1] = new module_11284.default();
  new module_11284.default();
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
  const _default = new module_11286.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11287.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11281.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11289.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11290.default();
  unshift5(_default4);
  return tmp;
}
const module_11277 = fn(_mod11277);
const module_11279 = fn(_mod11279);
const module_11281 = fn(_mod11281);
const module_11282 = fn(_mod11282);
const module_11283 = fn(_mod11283);
const module_11284 = fn(_mod11284);
const module_11285 = fn(_mod11285);
const module_11286 = fn(_mod11286);
const module_11287 = fn(_mod11287);
const module_11288 = fn(_mod11288);
const module_11289 = fn(_mod11289);
const module_11178 = fn(_mod11178);
const module_11290 = fn(_mod11290);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11286.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11287.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11281.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11289.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11290.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11145").Chrono(createConfiguration(true));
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
export const casual = chrono;
export const strict = chrono1;
