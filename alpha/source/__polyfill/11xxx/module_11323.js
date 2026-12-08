// Module ID: 11323
// Function ID: 11324
// Dependencies: [11324, 11326, 11328, 11329, 11330, 11331, 11332, 11333, 11334, 11335, 11336, 11192, 11199, 11201, 11225, 11337, 11232]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11323
import _mod11225 from "module_11225" /* 11225 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11232 */;
import _mod11324 from "module_11324" /* 11324 */;
import _mod11326 from "module_11326" /* 11326 */;
import _mod11328 from "module_11328" /* 11328 */;
import _mod11329 from "module_11329" /* 11329 */;
import _mod11330 from "module_11330" /* 11330 */;
import _mod11331 from "module_11331" /* 11331 */;
import _mod11332 from "module_11332" /* 11332 */;
import _mod11333 from "module_11333" /* 11333 */;
import _mod11334 from "module_11334" /* 11334 */;
import _mod11335 from "module_11335" /* 11335 */;
import _mod11336 from "module_11336" /* 11336 */;
import _mod11337 from "module_11337" /* 11337 */;
import { Chrono } from "module_11192" /* 11192 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11225.default(true), , , , , ];
  new module_11225.default(true);
  items[1] = new module_11324.default();
  new module_11324.default();
  items[2] = new module_11326.default();
  new module_11326.default();
  items[3] = new module_11335.default();
  new module_11335.default();
  items[4] = new module_11329.default(flag);
  new module_11329.default(flag);
  items[5] = new module_11330.default();
  new module_11330.default();
  items1 = [new module_11332.default(), ];
  new module_11332.default();
  items1[1] = new module_11331.default();
  new module_11331.default();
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
  const _default = new module_11333.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11334.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11328.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11336.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11337.default();
  unshift5(_default4);
  return tmp;
}
const module_11324 = fn(_mod11324);
const module_11326 = fn(_mod11326);
const module_11328 = fn(_mod11328);
const module_11329 = fn(_mod11329);
const module_11330 = fn(_mod11330);
const module_11331 = fn(_mod11331);
const module_11332 = fn(_mod11332);
const module_11333 = fn(_mod11333);
const module_11334 = fn(_mod11334);
const module_11335 = fn(_mod11335);
const module_11336 = fn(_mod11336);
const module_11225 = fn(_mod11225);
const module_11337 = fn(_mod11337);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11333.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11334.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11328.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11336.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11337.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11192").Chrono(createConfiguration(true));
const Chrono_export = require("module_11192").Chrono;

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
