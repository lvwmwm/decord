// Module ID: 11319
// Function ID: 11320
// Dependencies: [11234, 11192, 11199, 11201, 11320, 11303, 11305, 11306, 11307, 11308, 11321, 11322, 11232]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11319
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11232 */;
import _mod11234 from "module_11234" /* 11234 */;
import _mod11303 from "module_11303" /* 11303 */;
import _mod11305 from "module_11305" /* 11305 */;
import _mod11306 from "module_11306" /* 11306 */;
import _mod11307 from "module_11307" /* 11307 */;
import _mod11308 from "module_11308" /* 11308 */;
import _mod11320 from "module_11320" /* 11320 */;
import _mod11321 from "module_11321" /* 11321 */;
import _mod11322 from "module_11322" /* 11322 */;
import { Chrono } from "module_11192" /* 11192 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11303.default(), , , , ];
  new module_11303.default();
  items[1] = new module_11306.default();
  new module_11306.default();
  items[2] = new module_11308.default();
  new module_11308.default();
  items[3] = new module_11307.default();
  new module_11307.default();
  items[4] = new module_11305.default();
  new module_11305.default();
  items1 = [new module_11321.default(), ];
  new module_11321.default();
  items1[1] = new module_11322.default();
  new module_11322.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11234.default));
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
  const _default = new module_11320.default();
  unshift(_default);
  return tmp;
}
const module_11234 = fn(_mod11234);
const module_11320 = fn(_mod11320);
const module_11303 = fn(_mod11303);
const module_11305 = fn(_mod11305);
const module_11306 = fn(_mod11306);
const module_11307 = fn(_mod11307);
const module_11308 = fn(_mod11308);
const module_11321 = fn(_mod11321);
const module_11322 = fn(_mod11322);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11320.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11320.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11192").Chrono(createConfiguration());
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
export const hans = chrono;
export const casual = chrono2;
export const strict = chrono1;
