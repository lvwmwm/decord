// Module ID: 11221
// Function ID: 11222
// Dependencies: [11137, 11095, 11102, 11104, 11212, 11213, 11215, 11216, 11217, 11218, 11219, 11220, 11135]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11221
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11135 */;
import _mod11137 from "module_11137" /* 11137 */;
import _mod11212 from "module_11212" /* 11212 */;
import _mod11213 from "module_11213" /* 11213 */;
import _mod11215 from "module_11215" /* 11215 */;
import _mod11216 from "module_11216" /* 11216 */;
import _mod11217 from "module_11217" /* 11217 */;
import _mod11218 from "module_11218" /* 11218 */;
import _mod11219 from "module_11219" /* 11219 */;
import _mod11220 from "module_11220" /* 11220 */;
import { Chrono } from "module_11095" /* 11095 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11213.default(), , , , ];
  new module_11213.default();
  items[1] = new module_11216.default();
  new module_11216.default();
  items[2] = new module_11218.default();
  new module_11218.default();
  items[3] = new module_11217.default();
  new module_11217.default();
  items[4] = new module_11215.default();
  new module_11215.default();
  items1 = [new module_11219.default(), ];
  new module_11219.default();
  items1[1] = new module_11220.default();
  new module_11220.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11137.default));
  return result;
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
  const tmp = createConfiguration();
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11212.default();
  unshift(_default);
  return tmp;
}
const module_11137 = fn(_mod11137);
const module_11212 = fn(_mod11212);
const module_11213 = fn(_mod11213);
const module_11215 = fn(_mod11215);
const module_11216 = fn(_mod11216);
const module_11217 = fn(_mod11217);
const module_11218 = fn(_mod11218);
const module_11219 = fn(_mod11219);
const module_11220 = fn(_mod11220);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11212.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11212.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11095").Chrono(createConfiguration());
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
export const hant = chrono;
export const casual = chrono2;
export const strict = chrono1;
