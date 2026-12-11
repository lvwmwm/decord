// Module ID: 11341
// Function ID: 11342
// Dependencies: [11249, 11256, 11258, 11342, 11343, 11344, 11345, 11282, 11346, 11348, 11349, 11350, 11351, 11352, 11353, 11354, 11355, 11356, 11357, 11358, 11289]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11341
import _mod11282 from "module_11282" /* 11282 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11289 */;
import _mod11342 from "module_11342" /* 11342 */;
import _mod11343 from "module_11343" /* 11343 */;
import _mod11344 from "module_11344" /* 11344 */;
import _mod11345 from "module_11345" /* 11345 */;
import _mod11346 from "module_11346" /* 11346 */;
import _mod11348 from "module_11348" /* 11348 */;
import _mod11349 from "module_11349" /* 11349 */;
import _mod11350 from "module_11350" /* 11350 */;
import _mod11351 from "module_11351" /* 11351 */;
import _mod11352 from "module_11352" /* 11352 */;
import _mod11353 from "module_11353" /* 11353 */;
import _mod11354 from "module_11354" /* 11354 */;
import _mod11355 from "module_11355" /* 11355 */;
import _mod11356 from "module_11356" /* 11356 */;
import _mod11357 from "module_11357" /* 11357 */;
import _mod11358 from "module_11358" /* 11358 */;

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
  items = [new module_11282.default(flag2), , , , , , , , , ];
  new module_11282.default(flag2);
  items[1] = new module_11346.default();
  new module_11346.default();
  items[2] = new module_11349.default();
  new module_11349.default();
  items[3] = new module_11350.default();
  new module_11350.default();
  items[4] = new module_11348.default();
  new module_11348.default();
  items[5] = new module_11353.default();
  new module_11353.default();
  items[6] = new module_11351.default();
  new module_11351.default();
  items[7] = new module_11352.default(flag);
  new module_11352.default(flag);
  items[8] = new module_11357.default(flag);
  new module_11357.default(flag);
  items[9] = new module_11358.default(flag);
  new module_11358.default(flag);
  items1 = [new module_11343.default(), ];
  new module_11343.default();
  items1[1] = new module_11342.default();
  new module_11342.default();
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
  const _default = new module_11344.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11345.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11354.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11350.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11356.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_11355.default();
  unshift6(_default5);
  return tmp;
}
const module_11342 = fn(_mod11342);
const module_11343 = fn(_mod11343);
const module_11344 = fn(_mod11344);
const module_11345 = fn(_mod11345);
const module_11282 = fn(_mod11282);
const module_11346 = fn(_mod11346);
const module_11348 = fn(_mod11348);
const module_11349 = fn(_mod11349);
const module_11350 = fn(_mod11350);
const module_11351 = fn(_mod11351);
const module_11352 = fn(_mod11352);
const module_11353 = fn(_mod11353);
const module_11354 = fn(_mod11354);
const module_11355 = fn(_mod11355);
const module_11356 = fn(_mod11356);
const module_11357 = fn(_mod11357);
const module_11358 = fn(_mod11358);
const chrono = new require("module_11249").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11249").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11249").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
