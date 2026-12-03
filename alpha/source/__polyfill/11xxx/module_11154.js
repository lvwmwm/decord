// Module ID: 11154
// Function ID: 11155
// Dependencies: [11069, 11027, 11034, 11036, 11155, 11138, 11140, 11141, 11142, 11143, 11156, 11157, 11067]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11154
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11067 */;
import _mod11069 from "module_11069" /* 11069 */;
import _mod11138 from "module_11138" /* 11138 */;
import _mod11140 from "module_11140" /* 11140 */;
import _mod11141 from "module_11141" /* 11141 */;
import _mod11142 from "module_11142" /* 11142 */;
import _mod11143 from "module_11143" /* 11143 */;
import _mod11155 from "module_11155" /* 11155 */;
import _mod11156 from "module_11156" /* 11156 */;
import _mod11157 from "module_11157" /* 11157 */;
import { Chrono } from "module_11027" /* 11027 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11138.default(), , , , ];
  new module_11138.default();
  items[1] = new module_11141.default();
  new module_11141.default();
  items[2] = new module_11143.default();
  new module_11143.default();
  items[3] = new module_11142.default();
  new module_11142.default();
  items[4] = new module_11140.default();
  new module_11140.default();
  items1 = [new module_11156.default(), ];
  new module_11156.default();
  items1[1] = new module_11157.default();
  new module_11157.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11069.default));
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
  const _default = new module_11155.default();
  unshift(_default);
  return tmp;
}
const module_11069 = fn(_mod11069);
const module_11155 = fn(_mod11155);
const module_11138 = fn(_mod11138);
const module_11140 = fn(_mod11140);
const module_11141 = fn(_mod11141);
const module_11142 = fn(_mod11142);
const module_11143 = fn(_mod11143);
const module_11156 = fn(_mod11156);
const module_11157 = fn(_mod11157);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11155.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11155.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11027").Chrono(createConfiguration());
const Chrono_export = require("module_11027").Chrono;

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
