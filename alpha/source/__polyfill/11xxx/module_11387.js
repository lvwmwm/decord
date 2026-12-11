// Module ID: 11387
// Function ID: 11388
// Dependencies: [11303, 11261, 11268, 11270, 11378, 11379, 11381, 11382, 11383, 11384, 11385, 11386, 11301]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11387
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11301 */;
import _mod11303 from "module_11303" /* 11303 */;
import _mod11378 from "module_11378" /* 11378 */;
import _mod11379 from "module_11379" /* 11379 */;
import _mod11381 from "module_11381" /* 11381 */;
import _mod11382 from "module_11382" /* 11382 */;
import _mod11383 from "module_11383" /* 11383 */;
import _mod11384 from "module_11384" /* 11384 */;
import _mod11385 from "module_11385" /* 11385 */;
import _mod11386 from "module_11386" /* 11386 */;
import { Chrono } from "module_11261" /* 11261 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11379.default(), , , , ];
  new module_11379.default();
  items[1] = new module_11382.default();
  new module_11382.default();
  items[2] = new module_11384.default();
  new module_11384.default();
  items[3] = new module_11383.default();
  new module_11383.default();
  items[4] = new module_11381.default();
  new module_11381.default();
  items1 = [new module_11385.default(), ];
  new module_11385.default();
  items1[1] = new module_11386.default();
  new module_11386.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11303.default));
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
  const _default = new module_11378.default();
  unshift(_default);
  return tmp;
}
const module_11303 = fn(_mod11303);
const module_11378 = fn(_mod11378);
const module_11379 = fn(_mod11379);
const module_11381 = fn(_mod11381);
const module_11382 = fn(_mod11382);
const module_11383 = fn(_mod11383);
const module_11384 = fn(_mod11384);
const module_11385 = fn(_mod11385);
const module_11386 = fn(_mod11386);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11378.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11378.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11261").Chrono(createConfiguration());
const Chrono_export = require("module_11261").Chrono;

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
