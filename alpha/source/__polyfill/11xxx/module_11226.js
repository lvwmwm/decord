// Module ID: 11226
// Function ID: 11227
// Dependencies: [11227, 11229, 11231, 11232, 11233, 11234, 11235, 11236, 11237, 11238, 11239, 11095, 11102, 11104, 11128, 11240, 11135]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11226
import _mod11128 from "module_11128" /* 11128 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11135 */;
import _mod11227 from "module_11227" /* 11227 */;
import _mod11229 from "module_11229" /* 11229 */;
import _mod11231 from "module_11231" /* 11231 */;
import _mod11232 from "module_11232" /* 11232 */;
import _mod11233 from "module_11233" /* 11233 */;
import _mod11234 from "module_11234" /* 11234 */;
import _mod11235 from "module_11235" /* 11235 */;
import _mod11236 from "module_11236" /* 11236 */;
import _mod11237 from "module_11237" /* 11237 */;
import _mod11238 from "module_11238" /* 11238 */;
import _mod11239 from "module_11239" /* 11239 */;
import _mod11240 from "module_11240" /* 11240 */;
import { Chrono } from "module_11095" /* 11095 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11128.default(true), , , , , ];
  new module_11128.default(true);
  items[1] = new module_11227.default();
  new module_11227.default();
  items[2] = new module_11229.default();
  new module_11229.default();
  items[3] = new module_11238.default();
  new module_11238.default();
  items[4] = new module_11232.default(flag);
  new module_11232.default(flag);
  items[5] = new module_11233.default();
  new module_11233.default();
  items1 = [new module_11235.default(), ];
  new module_11235.default();
  items1[1] = new module_11234.default();
  new module_11234.default();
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
  const _default = new module_11236.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11237.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11231.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11239.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11240.default();
  unshift5(_default4);
  return tmp;
}
const module_11227 = fn(_mod11227);
const module_11229 = fn(_mod11229);
const module_11231 = fn(_mod11231);
const module_11232 = fn(_mod11232);
const module_11233 = fn(_mod11233);
const module_11234 = fn(_mod11234);
const module_11235 = fn(_mod11235);
const module_11236 = fn(_mod11236);
const module_11237 = fn(_mod11237);
const module_11238 = fn(_mod11238);
const module_11239 = fn(_mod11239);
const module_11128 = fn(_mod11128);
const module_11240 = fn(_mod11240);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11236.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11237.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11231.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11239.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11240.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11095").Chrono(createConfiguration(true));
const Chrono_export = require("module_11095").Chrono;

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
