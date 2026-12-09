// Module ID: 11310
// Function ID: 11311
// Dependencies: [11226, 11184, 11191, 11193, 11301, 11302, 11304, 11305, 11306, 11307, 11308, 11309, 11224]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11310
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11224 */;
import _mod11226 from "module_11226" /* 11226 */;
import _mod11301 from "module_11301" /* 11301 */;
import _mod11302 from "module_11302" /* 11302 */;
import _mod11304 from "module_11304" /* 11304 */;
import _mod11305 from "module_11305" /* 11305 */;
import _mod11306 from "module_11306" /* 11306 */;
import _mod11307 from "module_11307" /* 11307 */;
import _mod11308 from "module_11308" /* 11308 */;
import _mod11309 from "module_11309" /* 11309 */;
import { Chrono } from "module_11184" /* 11184 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11302.default(), , , , ];
  new module_11302.default();
  items[1] = new module_11305.default();
  new module_11305.default();
  items[2] = new module_11307.default();
  new module_11307.default();
  items[3] = new module_11306.default();
  new module_11306.default();
  items[4] = new module_11304.default();
  new module_11304.default();
  items1 = [new module_11308.default(), ];
  new module_11308.default();
  items1[1] = new module_11309.default();
  new module_11309.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11226.default));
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
  const _default = new module_11301.default();
  unshift(_default);
  return tmp;
}
const module_11226 = fn(_mod11226);
const module_11301 = fn(_mod11301);
const module_11302 = fn(_mod11302);
const module_11304 = fn(_mod11304);
const module_11305 = fn(_mod11305);
const module_11306 = fn(_mod11306);
const module_11307 = fn(_mod11307);
const module_11308 = fn(_mod11308);
const module_11309 = fn(_mod11309);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11301.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11301.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11184").Chrono(createConfiguration());
const Chrono_export = require("module_11184").Chrono;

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
