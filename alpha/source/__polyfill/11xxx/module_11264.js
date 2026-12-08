// Module ID: 11264
// Function ID: 11265
// Dependencies: [11265, 11267, 11268, 11269, 11270, 11271, 11272, 11192, 11199, 11201, 11273, 11274, 11238, 11232]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11264
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11232 */;
import _mod11238 from "module_11238" /* 11238 */;
import _mod11265 from "module_11265" /* 11265 */;
import _mod11267 from "module_11267" /* 11267 */;
import _mod11268 from "module_11268" /* 11268 */;
import _mod11269 from "module_11269" /* 11269 */;
import _mod11270 from "module_11270" /* 11270 */;
import _mod11271 from "module_11271" /* 11271 */;
import _mod11272 from "module_11272" /* 11272 */;
import _mod11273 from "module_11273" /* 11273 */;
import _mod11274 from "module_11274" /* 11274 */;
import { Chrono } from "module_11192" /* 11192 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11265.default(), , , , ];
  new module_11265.default();
  items[1] = new module_11269.default();
  new module_11269.default();
  items[2] = new module_11274.default();
  new module_11274.default();
  items[3] = new module_11270.default();
  new module_11270.default();
  items[4] = new module_11271.default();
  new module_11271.default();
  items1 = [new module_11273.default(), , ];
  new module_11273.default();
  items1[1] = new module_11272.default();
  new module_11272.default();
  items1[2] = new module_11267.default();
  new module_11267.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11238.default));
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
  const tmp = createConfiguration(false);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11268.default();
  unshift(_default);
  return tmp;
}
const module_11265 = fn(_mod11265);
const module_11267 = fn(_mod11267);
const module_11268 = fn(_mod11268);
const module_11269 = fn(_mod11269);
const module_11270 = fn(_mod11270);
const module_11271 = fn(_mod11271);
const module_11272 = fn(_mod11272);
const module_11273 = fn(_mod11273);
const module_11274 = fn(_mod11274);
const module_11238 = fn(_mod11238);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11268.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11192").Chrono(createConfiguration(true));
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
export const casual = chrono;
export const strict = chrono1;
