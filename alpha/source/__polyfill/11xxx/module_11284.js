// Module ID: 11284
// Function ID: 11285
// Dependencies: [11192, 11199, 11201, 11285, 11286, 11287, 11288, 11225, 11289, 11291, 11292, 11293, 11294, 11295, 11296, 11297, 11298, 11299, 11300, 11301, 11232]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11284
import _mod11225 from "module_11225" /* 11225 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11232 */;
import _mod11285 from "module_11285" /* 11285 */;
import _mod11286 from "module_11286" /* 11286 */;
import _mod11287 from "module_11287" /* 11287 */;
import _mod11288 from "module_11288" /* 11288 */;
import _mod11289 from "module_11289" /* 11289 */;
import _mod11291 from "module_11291" /* 11291 */;
import _mod11292 from "module_11292" /* 11292 */;
import _mod11293 from "module_11293" /* 11293 */;
import _mod11294 from "module_11294" /* 11294 */;
import _mod11295 from "module_11295" /* 11295 */;
import _mod11296 from "module_11296" /* 11296 */;
import _mod11297 from "module_11297" /* 11297 */;
import _mod11298 from "module_11298" /* 11298 */;
import _mod11299 from "module_11299" /* 11299 */;
import _mod11300 from "module_11300" /* 11300 */;
import _mod11301 from "module_11301" /* 11301 */;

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
  items = [new module_11225.default(flag2), , , , , , , , , ];
  new module_11225.default(flag2);
  items[1] = new module_11289.default();
  new module_11289.default();
  items[2] = new module_11292.default();
  new module_11292.default();
  items[3] = new module_11293.default();
  new module_11293.default();
  items[4] = new module_11291.default();
  new module_11291.default();
  items[5] = new module_11296.default();
  new module_11296.default();
  items[6] = new module_11294.default();
  new module_11294.default();
  items[7] = new module_11295.default(flag);
  new module_11295.default(flag);
  items[8] = new module_11300.default(flag);
  new module_11300.default(flag);
  items[9] = new module_11301.default(flag);
  new module_11301.default(flag);
  items1 = [new module_11286.default(), ];
  new module_11286.default();
  items1[1] = new module_11285.default();
  new module_11285.default();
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
  const _default = new module_11287.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11288.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11297.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11293.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11299.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_11298.default();
  unshift6(_default5);
  return tmp;
}
const module_11285 = fn(_mod11285);
const module_11286 = fn(_mod11286);
const module_11287 = fn(_mod11287);
const module_11288 = fn(_mod11288);
const module_11225 = fn(_mod11225);
const module_11289 = fn(_mod11289);
const module_11291 = fn(_mod11291);
const module_11292 = fn(_mod11292);
const module_11293 = fn(_mod11293);
const module_11294 = fn(_mod11294);
const module_11295 = fn(_mod11295);
const module_11296 = fn(_mod11296);
const module_11297 = fn(_mod11297);
const module_11298 = fn(_mod11298);
const module_11299 = fn(_mod11299);
const module_11300 = fn(_mod11300);
const module_11301 = fn(_mod11301);
const chrono = new require("module_11192").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11192").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11192").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
