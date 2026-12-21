// Module ID: 11713
// Function ID: 11714
// Dependencies: [11629, 11587, 11594, 11596, 11704, 11705, 11707, 11708, 11709, 11710, 11711, 11712, 11627]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11713
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11627 */;
import _mod11629 from "module_11629" /* 11629 */;
import _mod11704 from "module_11704" /* 11704 */;
import _mod11705 from "module_11705" /* 11705 */;
import _mod11707 from "module_11707" /* 11707 */;
import _mod11708 from "module_11708" /* 11708 */;
import _mod11709 from "module_11709" /* 11709 */;
import _mod11710 from "module_11710" /* 11710 */;
import _mod11711 from "module_11711" /* 11711 */;
import _mod11712 from "module_11712" /* 11712 */;
import { Chrono } from "module_11587" /* 11587 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11705.default(), , , , ];
  new module_11705.default();
  items[1] = new module_11708.default();
  new module_11708.default();
  items[2] = new module_11710.default();
  new module_11710.default();
  items[3] = new module_11709.default();
  new module_11709.default();
  items[4] = new module_11707.default();
  new module_11707.default();
  items1 = [new module_11711.default(), ];
  new module_11711.default();
  items1[1] = new module_11712.default();
  new module_11712.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11629.default));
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
  const _default = new module_11704.default();
  unshift(_default);
  return tmp;
}
const module_11629 = fn(_mod11629);
const module_11704 = fn(_mod11704);
const module_11705 = fn(_mod11705);
const module_11707 = fn(_mod11707);
const module_11708 = fn(_mod11708);
const module_11709 = fn(_mod11709);
const module_11710 = fn(_mod11710);
const module_11711 = fn(_mod11711);
const module_11712 = fn(_mod11712);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11704.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11704.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11587").Chrono(createConfiguration());
const Chrono_export = require("module_11587").Chrono;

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
