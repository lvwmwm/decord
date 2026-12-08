// Module ID: 11251
// Function ID: 11252
// Dependencies: [11192, 11199, 11201, 11252, 11253, 11225, 11254, 11255, 11256, 11257, 11259, 11260, 11261, 11262, 11263, 11232]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11251
import _mod11225 from "module_11225" /* 11225 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11232 */;
import _mod11252 from "module_11252" /* 11252 */;
import _mod11253 from "module_11253" /* 11253 */;
import _mod11254 from "module_11254" /* 11254 */;
import _mod11255 from "module_11255" /* 11255 */;
import _mod11256 from "module_11256" /* 11256 */;
import _mod11257 from "module_11257" /* 11257 */;
import _mod11259 from "module_11259" /* 11259 */;
import _mod11260 from "module_11260" /* 11260 */;
import _mod11261 from "module_11261" /* 11261 */;
import _mod11262 from "module_11262" /* 11262 */;
import _mod11263 from "module_11263" /* 11263 */;
import { Chrono } from "module_11192" /* 11192 */;

const require = globalThis.__r;

function createConfiguration(flag, arg1) {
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
  items = [new module_11225.default(flag2), , , , , , ];
  new module_11225.default(flag2);
  items[1] = new module_11260.default();
  new module_11260.default();
  items[2] = new module_11254.default();
  new module_11254.default();
  items[3] = new module_11259.default();
  new module_11259.default();
  items[4] = new module_11261.default();
  new module_11261.default();
  items[5] = new module_11262.default();
  new module_11262.default();
  items[6] = new module_11257.default();
  new module_11257.default();
  items1 = [new module_11255.default(), ];
  new module_11255.default();
  items1[1] = new module_11256.default();
  new module_11256.default();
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
  const _default = new module_11252.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11253.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11263.default();
  unshift3(_default2);
  return tmp;
}
const module_11252 = fn(_mod11252);
const module_11253 = fn(_mod11253);
const module_11225 = fn(_mod11225);
const module_11254 = fn(_mod11254);
const module_11255 = fn(_mod11255);
const module_11256 = fn(_mod11256);
const module_11257 = fn(_mod11257);
const module_11259 = fn(_mod11259);
const module_11260 = fn(_mod11260);
const module_11261 = fn(_mod11261);
const module_11262 = fn(_mod11262);
const module_11263 = fn(_mod11263);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11252.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11253.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11263.default();
unshift3(_default2);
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
