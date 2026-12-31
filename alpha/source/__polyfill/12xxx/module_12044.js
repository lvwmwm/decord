// Module ID: 12044
// Function ID: 12045
// Dependencies: [12045, 12047, 12049, 12050, 12051, 12052, 12053, 12054, 12055, 12056, 12057, 11888, 11895, 11897, 11921, 12058, 11933, 11928]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12044
import _mod11921 from "module_11921" /* 11921 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11928 */;
import _mod11933 from "module_11933" /* 11933 */;
import _mod12045 from "module_12045" /* 12045 */;
import _mod12047 from "module_12047" /* 12047 */;
import _mod12049 from "module_12049" /* 12049 */;
import _mod12050 from "module_12050" /* 12050 */;
import _mod12051 from "module_12051" /* 12051 */;
import _mod12052 from "module_12052" /* 12052 */;
import _mod12053 from "module_12053" /* 12053 */;
import _mod12054 from "module_12054" /* 12054 */;
import _mod12055 from "module_12055" /* 12055 */;
import _mod12056 from "module_12056" /* 12056 */;
import _mod12057 from "module_12057" /* 12057 */;
import _mod12058 from "module_12058" /* 12058 */;
import { Chrono } from "module_11888" /* 11888 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11933.default(), , , , , , ];
  new module_11933.default();
  items[1] = new module_11921.default(true);
  new module_11921.default(true);
  items[2] = new module_12045.default();
  new module_12045.default();
  items[3] = new module_12047.default();
  new module_12047.default();
  items[4] = new module_12056.default();
  new module_12056.default();
  items[5] = new module_12050.default(flag);
  new module_12050.default(flag);
  items[6] = new module_12051.default();
  new module_12051.default();
  items1 = [new module_12053.default(), ];
  new module_12053.default();
  items1[1] = new module_12052.default();
  new module_12052.default();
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
  const _default = new module_12054.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_12055.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_12049.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_12057.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_12058.default();
  unshift5(_default4);
  return tmp;
}
const module_12045 = fn(_mod12045);
const module_12047 = fn(_mod12047);
const module_12049 = fn(_mod12049);
const module_12050 = fn(_mod12050);
const module_12051 = fn(_mod12051);
const module_12052 = fn(_mod12052);
const module_12053 = fn(_mod12053);
const module_12054 = fn(_mod12054);
const module_12055 = fn(_mod12055);
const module_12056 = fn(_mod12056);
const module_12057 = fn(_mod12057);
const module_11921 = fn(_mod11921);
const module_12058 = fn(_mod12058);
const module_11933 = fn(_mod11933);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12054.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_12055.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_12049.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_12057.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_12058.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11888").Chrono(createConfiguration(true));
const Chrono_export = require("module_11888").Chrono;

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
