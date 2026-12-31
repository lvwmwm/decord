// Module ID: 12019
// Function ID: 12020
// Dependencies: [12020, 12022, 12024, 12025, 12026, 12027, 12028, 12029, 12030, 12031, 12032, 11888, 11895, 11897, 11921, 12033, 11928]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12019
import _mod11921 from "module_11921" /* 11921 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11928 */;
import _mod12020 from "module_12020" /* 12020 */;
import _mod12022 from "module_12022" /* 12022 */;
import _mod12024 from "module_12024" /* 12024 */;
import _mod12025 from "module_12025" /* 12025 */;
import _mod12026 from "module_12026" /* 12026 */;
import _mod12027 from "module_12027" /* 12027 */;
import _mod12028 from "module_12028" /* 12028 */;
import _mod12029 from "module_12029" /* 12029 */;
import _mod12030 from "module_12030" /* 12030 */;
import _mod12031 from "module_12031" /* 12031 */;
import _mod12032 from "module_12032" /* 12032 */;
import _mod12033 from "module_12033" /* 12033 */;
import { Chrono } from "module_11888" /* 11888 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11921.default(true), , , , , ];
  new module_11921.default(true);
  items[1] = new module_12020.default();
  new module_12020.default();
  items[2] = new module_12022.default();
  new module_12022.default();
  items[3] = new module_12031.default();
  new module_12031.default();
  items[4] = new module_12025.default(flag);
  new module_12025.default(flag);
  items[5] = new module_12026.default();
  new module_12026.default();
  items1 = [new module_12028.default(), ];
  new module_12028.default();
  items1[1] = new module_12027.default();
  new module_12027.default();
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
  const _default = new module_12029.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_12030.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_12024.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_12032.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_12033.default();
  unshift5(_default4);
  return tmp;
}
const module_12020 = fn(_mod12020);
const module_12022 = fn(_mod12022);
const module_12024 = fn(_mod12024);
const module_12025 = fn(_mod12025);
const module_12026 = fn(_mod12026);
const module_12027 = fn(_mod12027);
const module_12028 = fn(_mod12028);
const module_12029 = fn(_mod12029);
const module_12030 = fn(_mod12030);
const module_12031 = fn(_mod12031);
const module_12032 = fn(_mod12032);
const module_11921 = fn(_mod11921);
const module_12033 = fn(_mod12033);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12029.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_12030.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_12024.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_12032.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_12033.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11888").Chrono(createConfiguration(true));
const Chrono_export = require("module_11888").Chrono;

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
