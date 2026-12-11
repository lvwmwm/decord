// Module ID: 11388
// Function ID: 11389
// Dependencies: [11303, 11261, 11268, 11270, 11389, 11372, 11374, 11375, 11376, 11377, 11390, 11391, 11301]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11388
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11301 */;
import _mod11303 from "module_11303" /* 11303 */;
import _mod11372 from "module_11372" /* 11372 */;
import _mod11374 from "module_11374" /* 11374 */;
import _mod11375 from "module_11375" /* 11375 */;
import _mod11376 from "module_11376" /* 11376 */;
import _mod11377 from "module_11377" /* 11377 */;
import _mod11389 from "module_11389" /* 11389 */;
import _mod11390 from "module_11390" /* 11390 */;
import _mod11391 from "module_11391" /* 11391 */;
import { Chrono } from "module_11261" /* 11261 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11372.default(), , , , ];
  new module_11372.default();
  items[1] = new module_11375.default();
  new module_11375.default();
  items[2] = new module_11377.default();
  new module_11377.default();
  items[3] = new module_11376.default();
  new module_11376.default();
  items[4] = new module_11374.default();
  new module_11374.default();
  items1 = [new module_11390.default(), ];
  new module_11390.default();
  items1[1] = new module_11391.default();
  new module_11391.default();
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
  const _default = new module_11389.default();
  unshift(_default);
  return tmp;
}
const module_11303 = fn(_mod11303);
const module_11389 = fn(_mod11389);
const module_11372 = fn(_mod11372);
const module_11374 = fn(_mod11374);
const module_11375 = fn(_mod11375);
const module_11376 = fn(_mod11376);
const module_11377 = fn(_mod11377);
const module_11390 = fn(_mod11390);
const module_11391 = fn(_mod11391);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11389.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11389.default();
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
export const hans = chrono;
export const casual = chrono2;
export const strict = chrono1;
