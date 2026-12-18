// Module ID: 11517
// Function ID: 11518
// Dependencies: [11432, 11390, 11397, 11399, 11518, 11501, 11503, 11504, 11505, 11506, 11519, 11520, 11430]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11517
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11430 */;
import _mod11432 from "module_11432" /* 11432 */;
import _mod11501 from "module_11501" /* 11501 */;
import _mod11503 from "module_11503" /* 11503 */;
import _mod11504 from "module_11504" /* 11504 */;
import _mod11505 from "module_11505" /* 11505 */;
import _mod11506 from "module_11506" /* 11506 */;
import _mod11518 from "module_11518" /* 11518 */;
import _mod11519 from "module_11519" /* 11519 */;
import _mod11520 from "module_11520" /* 11520 */;
import { Chrono } from "module_11390" /* 11390 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11501.default(), , , , ];
  new module_11501.default();
  items[1] = new module_11504.default();
  new module_11504.default();
  items[2] = new module_11506.default();
  new module_11506.default();
  items[3] = new module_11505.default();
  new module_11505.default();
  items[4] = new module_11503.default();
  new module_11503.default();
  items1 = [new module_11519.default(), ];
  new module_11519.default();
  items1[1] = new module_11520.default();
  new module_11520.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11432.default));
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
  const _default = new module_11518.default();
  unshift(_default);
  return tmp;
}
const module_11432 = fn(_mod11432);
const module_11518 = fn(_mod11518);
const module_11501 = fn(_mod11501);
const module_11503 = fn(_mod11503);
const module_11504 = fn(_mod11504);
const module_11505 = fn(_mod11505);
const module_11506 = fn(_mod11506);
const module_11519 = fn(_mod11519);
const module_11520 = fn(_mod11520);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11518.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11518.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11390").Chrono(createConfiguration());
const Chrono_export = require("module_11390").Chrono;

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
