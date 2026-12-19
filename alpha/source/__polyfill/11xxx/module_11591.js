// Module ID: 11591
// Function ID: 11592
// Dependencies: [11544, 11551, 11553, 11577, 11589, 11592, 11593, 11595, 11596, 11597, 11598, 11599, 11600, 11601, 11602, 11584]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11591
import _mod11577 from "module_11577" /* 11577 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11584 */;
import _mod11589 from "module_11589" /* 11589 */;
import _mod11592 from "module_11592" /* 11592 */;
import _mod11593 from "module_11593" /* 11593 */;
import _mod11595 from "module_11595" /* 11595 */;
import _mod11596 from "module_11596" /* 11596 */;
import _mod11597 from "module_11597" /* 11597 */;
import _mod11598 from "module_11598" /* 11598 */;
import _mod11599 from "module_11599" /* 11599 */;
import _mod11600 from "module_11600" /* 11600 */;
import _mod11601 from "module_11601" /* 11601 */;
import _mod11602 from "module_11602" /* 11602 */;
import { Chrono } from "module_11544" /* 11544 */;

const require = globalThis.__r;

function createConfiguration(flag, arg1) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = arg1;
  if (arg1 === undefined) {
    flag2 = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11589.default(), , , , , , ];
  new module_11589.default();
  items[1] = new module_11577.default(flag2);
  new module_11577.default(flag2);
  items[2] = new module_11592.default();
  new module_11592.default();
  items[3] = new module_11595.default();
  new module_11595.default();
  items[4] = new module_11600.default();
  new module_11600.default();
  items[5] = new module_11593.default();
  new module_11593.default();
  items[6] = new module_11602.default();
  new module_11602.default();
  items1 = [new module_11596.default(), ];
  new module_11596.default();
  items1[1] = new module_11597.default();
  new module_11597.default();
  return includeCommonConfiguration(obj, flag);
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
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  const tmp = createConfiguration(false, flag);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11599.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11598.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11601.default();
  unshift3(_default2);
  return tmp;
}
const module_11577 = fn(_mod11577);
const module_11589 = fn(_mod11589);
const module_11592 = fn(_mod11592);
const module_11593 = fn(_mod11593);
const module_11595 = fn(_mod11595);
const module_11596 = fn(_mod11596);
const module_11597 = fn(_mod11597);
const module_11598 = fn(_mod11598);
const module_11599 = fn(_mod11599);
const module_11600 = fn(_mod11600);
const module_11601 = fn(_mod11601);
const module_11602 = fn(_mod11602);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11599.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11598.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11601.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11544").Chrono(createConfiguration(true));
const Chrono_export = require("module_11544").Chrono;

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
