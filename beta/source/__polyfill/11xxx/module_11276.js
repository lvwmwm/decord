// Module ID: 11276
// Function ID: 11277
// Dependencies: [11184, 11191, 11193, 11277, 11278, 11279, 11280, 11217, 11281, 11283, 11284, 11285, 11286, 11287, 11288, 11289, 11290, 11291, 11292, 11293, 11224]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11276
import _mod11217 from "module_11217" /* 11217 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11224 */;
import _mod11277 from "module_11277" /* 11277 */;
import _mod11278 from "module_11278" /* 11278 */;
import _mod11279 from "module_11279" /* 11279 */;
import _mod11280 from "module_11280" /* 11280 */;
import _mod11281 from "module_11281" /* 11281 */;
import _mod11283 from "module_11283" /* 11283 */;
import _mod11284 from "module_11284" /* 11284 */;
import _mod11285 from "module_11285" /* 11285 */;
import _mod11286 from "module_11286" /* 11286 */;
import _mod11287 from "module_11287" /* 11287 */;
import _mod11288 from "module_11288" /* 11288 */;
import _mod11289 from "module_11289" /* 11289 */;
import _mod11290 from "module_11290" /* 11290 */;
import _mod11291 from "module_11291" /* 11291 */;
import _mod11292 from "module_11292" /* 11292 */;
import _mod11293 from "module_11293" /* 11293 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = arg1;
  if (arg1 === undefined) {
    flag2 = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11217.default(flag2), , , , , , , , , ];
  new module_11217.default(flag2);
  items[1] = new module_11281.default();
  new module_11281.default();
  items[2] = new module_11284.default();
  new module_11284.default();
  items[3] = new module_11285.default();
  new module_11285.default();
  items[4] = new module_11283.default();
  new module_11283.default();
  items[5] = new module_11288.default();
  new module_11288.default();
  items[6] = new module_11286.default();
  new module_11286.default();
  items[7] = new module_11287.default(flag);
  new module_11287.default(flag);
  items[8] = new module_11292.default(flag);
  new module_11292.default(flag);
  items[9] = new module_11293.default(flag);
  new module_11293.default(flag);
  items1 = [new module_11278.default(), ];
  new module_11278.default();
  items1[1] = new module_11277.default();
  new module_11277.default();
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
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  const tmp = createConfiguration(false, flag);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11279.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11280.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11289.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11285.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11291.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_11290.default();
  unshift6(_default5);
  return tmp;
}
const module_11277 = fn(_mod11277);
const module_11278 = fn(_mod11278);
const module_11279 = fn(_mod11279);
const module_11280 = fn(_mod11280);
const module_11217 = fn(_mod11217);
const module_11281 = fn(_mod11281);
const module_11283 = fn(_mod11283);
const module_11284 = fn(_mod11284);
const module_11285 = fn(_mod11285);
const module_11286 = fn(_mod11286);
const module_11287 = fn(_mod11287);
const module_11288 = fn(_mod11288);
const module_11289 = fn(_mod11289);
const module_11290 = fn(_mod11290);
const module_11291 = fn(_mod11291);
const module_11292 = fn(_mod11292);
const module_11293 = fn(_mod11293);
const chrono = new require("module_11184").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11184").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11184").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
