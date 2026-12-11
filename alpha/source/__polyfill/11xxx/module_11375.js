// Module ID: 11375
// Function ID: 11376
// Dependencies: [11291, 11249, 11256, 11258, 11366, 11367, 11369, 11370, 11371, 11372, 11373, 11374, 11289]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11375
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11289 */;
import _mod11291 from "module_11291" /* 11291 */;
import _mod11366 from "module_11366" /* 11366 */;
import _mod11367 from "module_11367" /* 11367 */;
import _mod11369 from "module_11369" /* 11369 */;
import _mod11370 from "module_11370" /* 11370 */;
import _mod11371 from "module_11371" /* 11371 */;
import _mod11372 from "module_11372" /* 11372 */;
import _mod11373 from "module_11373" /* 11373 */;
import _mod11374 from "module_11374" /* 11374 */;
import { Chrono } from "module_11249" /* 11249 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11367.default(), , , , ];
  new module_11367.default();
  items[1] = new module_11370.default();
  new module_11370.default();
  items[2] = new module_11372.default();
  new module_11372.default();
  items[3] = new module_11371.default();
  new module_11371.default();
  items[4] = new module_11369.default();
  new module_11369.default();
  items1 = [new module_11373.default(), ];
  new module_11373.default();
  items1[1] = new module_11374.default();
  new module_11374.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11291.default));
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
  const _default = new module_11366.default();
  unshift(_default);
  return tmp;
}
const module_11291 = fn(_mod11291);
const module_11366 = fn(_mod11366);
const module_11367 = fn(_mod11367);
const module_11369 = fn(_mod11369);
const module_11370 = fn(_mod11370);
const module_11371 = fn(_mod11371);
const module_11372 = fn(_mod11372);
const module_11373 = fn(_mod11373);
const module_11374 = fn(_mod11374);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11366.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11366.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11249").Chrono(createConfiguration());
const Chrono_export = require("module_11249").Chrono;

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
