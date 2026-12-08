// Module ID: 11348
// Function ID: 11349
// Dependencies: [11349, 11351, 11353, 11354, 11355, 11356, 11357, 11358, 11359, 11360, 11361, 11192, 11199, 11201, 11225, 11362, 11237, 11232]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11348
import _mod11225 from "module_11225" /* 11225 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11232 */;
import _mod11237 from "module_11237" /* 11237 */;
import _mod11349 from "module_11349" /* 11349 */;
import _mod11351 from "module_11351" /* 11351 */;
import _mod11353 from "module_11353" /* 11353 */;
import _mod11354 from "module_11354" /* 11354 */;
import _mod11355 from "module_11355" /* 11355 */;
import _mod11356 from "module_11356" /* 11356 */;
import _mod11357 from "module_11357" /* 11357 */;
import _mod11358 from "module_11358" /* 11358 */;
import _mod11359 from "module_11359" /* 11359 */;
import _mod11360 from "module_11360" /* 11360 */;
import _mod11361 from "module_11361" /* 11361 */;
import _mod11362 from "module_11362" /* 11362 */;
import { Chrono } from "module_11192" /* 11192 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11237.default(), , , , , , ];
  new module_11237.default();
  items[1] = new module_11225.default(true);
  new module_11225.default(true);
  items[2] = new module_11349.default();
  new module_11349.default();
  items[3] = new module_11351.default();
  new module_11351.default();
  items[4] = new module_11360.default();
  new module_11360.default();
  items[5] = new module_11354.default(flag);
  new module_11354.default(flag);
  items[6] = new module_11355.default();
  new module_11355.default();
  items1 = [new module_11357.default(), ];
  new module_11357.default();
  items1[1] = new module_11356.default();
  new module_11356.default();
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
  const _default = new module_11358.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11359.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11353.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11361.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11362.default();
  unshift5(_default4);
  return tmp;
}
const module_11349 = fn(_mod11349);
const module_11351 = fn(_mod11351);
const module_11353 = fn(_mod11353);
const module_11354 = fn(_mod11354);
const module_11355 = fn(_mod11355);
const module_11356 = fn(_mod11356);
const module_11357 = fn(_mod11357);
const module_11358 = fn(_mod11358);
const module_11359 = fn(_mod11359);
const module_11360 = fn(_mod11360);
const module_11361 = fn(_mod11361);
const module_11225 = fn(_mod11225);
const module_11362 = fn(_mod11362);
const module_11237 = fn(_mod11237);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11358.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11359.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11353.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11361.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11362.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11192").Chrono(createConfiguration(true));
const Chrono_export = require("module_11192").Chrono;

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
