// Module ID: 11395
// Function ID: 11396
// Dependencies: [11249, 11256, 11258, 11282, 11396, 11398, 11399, 11400, 11401, 11402, 11403, 11404, 11289]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11395
import _mod11282 from "module_11282" /* 11282 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11289 */;
import _mod11396 from "module_11396" /* 11396 */;
import _mod11398 from "module_11398" /* 11398 */;
import _mod11399 from "module_11399" /* 11399 */;
import _mod11400 from "module_11400" /* 11400 */;
import _mod11401 from "module_11401" /* 11401 */;
import _mod11402 from "module_11402" /* 11402 */;
import _mod11403 from "module_11403" /* 11403 */;
import _mod11404 from "module_11404" /* 11404 */;
import { Chrono } from "module_11249" /* 11249 */;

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
  items = [new module_11282.default(flag2), , , , ];
  new module_11282.default(flag2);
  items[1] = new module_11396.default();
  new module_11396.default();
  items[2] = new module_11398.default();
  new module_11398.default();
  items[3] = new module_11401.default();
  new module_11401.default();
  items[4] = new module_11404.default();
  new module_11404.default();
  items1 = [new module_11399.default(), ];
  new module_11399.default();
  items1[1] = new module_11400.default();
  new module_11400.default();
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
  const push = parsers.push;
  const _default = new module_11402.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11403.default();
  push2(_default1);
  return tmp;
}
const module_11282 = fn(_mod11282);
const module_11396 = fn(_mod11396);
const module_11398 = fn(_mod11398);
const module_11399 = fn(_mod11399);
const module_11400 = fn(_mod11400);
const module_11401 = fn(_mod11401);
const module_11402 = fn(_mod11402);
const module_11403 = fn(_mod11403);
const module_11404 = fn(_mod11404);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11402.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11403.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11249").Chrono(createConfiguration(true));
const Chrono_export = require("module_11249").Chrono;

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
