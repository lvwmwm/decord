// Module ID: 11220
// Function ID: 11221
// Dependencies: [11136, 11094, 11101, 11103, 11211, 11212, 11214, 11215, 11216, 11217, 11218, 11219, 11134]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11220
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11134 */;
import _mod11136 from "module_11136" /* 11136 */;
import _mod11211 from "module_11211" /* 11211 */;
import _mod11212 from "module_11212" /* 11212 */;
import _mod11214 from "module_11214" /* 11214 */;
import _mod11215 from "module_11215" /* 11215 */;
import _mod11216 from "module_11216" /* 11216 */;
import _mod11217 from "module_11217" /* 11217 */;
import _mod11218 from "module_11218" /* 11218 */;
import _mod11219 from "module_11219" /* 11219 */;
import { Chrono } from "module_11094" /* 11094 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11212.default(), , , , ];
  new module_11212.default();
  items[1] = new module_11215.default();
  new module_11215.default();
  items[2] = new module_11217.default();
  new module_11217.default();
  items[3] = new module_11216.default();
  new module_11216.default();
  items[4] = new module_11214.default();
  new module_11214.default();
  items1 = [new module_11218.default(), ];
  new module_11218.default();
  items1[1] = new module_11219.default();
  new module_11219.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11136.default));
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
  const _default = new module_11211.default();
  unshift(_default);
  return tmp;
}
const module_11136 = fn(_mod11136);
const module_11211 = fn(_mod11211);
const module_11212 = fn(_mod11212);
const module_11214 = fn(_mod11214);
const module_11215 = fn(_mod11215);
const module_11216 = fn(_mod11216);
const module_11217 = fn(_mod11217);
const module_11218 = fn(_mod11218);
const module_11219 = fn(_mod11219);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11211.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11211.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11094").Chrono(createConfiguration());
const Chrono_export = require("module_11094").Chrono;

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
