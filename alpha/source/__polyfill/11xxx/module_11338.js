// Module ID: 11338
// Function ID: 11339
// Dependencies: [11339, 11341, 11343, 11344, 11345, 11346, 11347, 11348, 11349, 11350, 11351, 11182, 11189, 11191, 11215, 11352, 11227, 11222]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11338
import _mod11215 from "module_11215" /* 11215 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11222 */;
import _mod11227 from "module_11227" /* 11227 */;
import _mod11339 from "module_11339" /* 11339 */;
import _mod11341 from "module_11341" /* 11341 */;
import _mod11343 from "module_11343" /* 11343 */;
import _mod11344 from "module_11344" /* 11344 */;
import _mod11345 from "module_11345" /* 11345 */;
import _mod11346 from "module_11346" /* 11346 */;
import _mod11347 from "module_11347" /* 11347 */;
import _mod11348 from "module_11348" /* 11348 */;
import _mod11349 from "module_11349" /* 11349 */;
import _mod11350 from "module_11350" /* 11350 */;
import _mod11351 from "module_11351" /* 11351 */;
import _mod11352 from "module_11352" /* 11352 */;
import { Chrono } from "module_11182" /* 11182 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11227.default(), , , , , , ];
  new module_11227.default();
  items[1] = new module_11215.default(true);
  new module_11215.default(true);
  items[2] = new module_11339.default();
  new module_11339.default();
  items[3] = new module_11341.default();
  new module_11341.default();
  items[4] = new module_11350.default();
  new module_11350.default();
  items[5] = new module_11344.default(flag);
  new module_11344.default(flag);
  items[6] = new module_11345.default();
  new module_11345.default();
  items1 = [new module_11347.default(), ];
  new module_11347.default();
  items1[1] = new module_11346.default();
  new module_11346.default();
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
  const _default = new module_11348.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11349.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11343.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11351.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11352.default();
  unshift5(_default4);
  return tmp;
}
const module_11339 = fn(_mod11339);
const module_11341 = fn(_mod11341);
const module_11343 = fn(_mod11343);
const module_11344 = fn(_mod11344);
const module_11345 = fn(_mod11345);
const module_11346 = fn(_mod11346);
const module_11347 = fn(_mod11347);
const module_11348 = fn(_mod11348);
const module_11349 = fn(_mod11349);
const module_11350 = fn(_mod11350);
const module_11351 = fn(_mod11351);
const module_11215 = fn(_mod11215);
const module_11352 = fn(_mod11352);
const module_11227 = fn(_mod11227);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11348.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11349.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11343.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11351.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11352.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11182").Chrono(createConfiguration(true));
const Chrono_export = require("module_11182").Chrono;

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
