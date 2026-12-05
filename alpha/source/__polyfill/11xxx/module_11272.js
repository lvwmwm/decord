// Module ID: 11272
// Function ID: 11273
// Dependencies: [11187, 11145, 11152, 11154, 11273, 11256, 11258, 11259, 11260, 11261, 11274, 11275, 11185]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11272
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11185 */;
import _mod11187 from "module_11187" /* 11187 */;
import _mod11256 from "module_11256" /* 11256 */;
import _mod11258 from "module_11258" /* 11258 */;
import _mod11259 from "module_11259" /* 11259 */;
import _mod11260 from "module_11260" /* 11260 */;
import _mod11261 from "module_11261" /* 11261 */;
import _mod11273 from "module_11273" /* 11273 */;
import _mod11274 from "module_11274" /* 11274 */;
import _mod11275 from "module_11275" /* 11275 */;
import { Chrono } from "module_11145" /* 11145 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11256.default(), , , , ];
  new module_11256.default();
  items[1] = new module_11259.default();
  new module_11259.default();
  items[2] = new module_11261.default();
  new module_11261.default();
  items[3] = new module_11260.default();
  new module_11260.default();
  items[4] = new module_11258.default();
  new module_11258.default();
  items1 = [new module_11274.default(), ];
  new module_11274.default();
  items1[1] = new module_11275.default();
  new module_11275.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11187.default));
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
  const _default = new module_11273.default();
  unshift(_default);
  return tmp;
}
const module_11187 = fn(_mod11187);
const module_11273 = fn(_mod11273);
const module_11256 = fn(_mod11256);
const module_11258 = fn(_mod11258);
const module_11259 = fn(_mod11259);
const module_11260 = fn(_mod11260);
const module_11261 = fn(_mod11261);
const module_11274 = fn(_mod11274);
const module_11275 = fn(_mod11275);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11273.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11273.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11145").Chrono(createConfiguration());
const Chrono_export = require("module_11145").Chrono;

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
