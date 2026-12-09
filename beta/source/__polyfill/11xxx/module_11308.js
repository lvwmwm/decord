// Module ID: 11308
// Function ID: 11309
// Dependencies: [11224, 11182, 11189, 11191, 11299, 11300, 11302, 11303, 11304, 11305, 11306, 11307, 11222]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11308
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11222 */;
import _mod11224 from "module_11224" /* 11224 */;
import _mod11299 from "module_11299" /* 11299 */;
import _mod11300 from "module_11300" /* 11300 */;
import _mod11302 from "module_11302" /* 11302 */;
import _mod11303 from "module_11303" /* 11303 */;
import _mod11304 from "module_11304" /* 11304 */;
import _mod11305 from "module_11305" /* 11305 */;
import _mod11306 from "module_11306" /* 11306 */;
import _mod11307 from "module_11307" /* 11307 */;
import { Chrono } from "module_11182" /* 11182 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11300.default(), , , , ];
  new module_11300.default();
  items[1] = new module_11303.default();
  new module_11303.default();
  items[2] = new module_11305.default();
  new module_11305.default();
  items[3] = new module_11304.default();
  new module_11304.default();
  items[4] = new module_11302.default();
  new module_11302.default();
  items1 = [new module_11306.default(), ];
  new module_11306.default();
  items1[1] = new module_11307.default();
  new module_11307.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11224.default));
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
  const _default = new module_11299.default();
  unshift(_default);
  return tmp;
}
const module_11224 = fn(_mod11224);
const module_11299 = fn(_mod11299);
const module_11300 = fn(_mod11300);
const module_11302 = fn(_mod11302);
const module_11303 = fn(_mod11303);
const module_11304 = fn(_mod11304);
const module_11305 = fn(_mod11305);
const module_11306 = fn(_mod11306);
const module_11307 = fn(_mod11307);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11299.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11299.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11182").Chrono(createConfiguration());
const Chrono_export = require("module_11182").Chrono;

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
