// Module ID: 11853
// Function ID: 11854
// Dependencies: [11707, 11714, 11716, 11740, 11854, 11856, 11857, 11858, 11859, 11860, 11861, 11862, 11747]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11853
import _mod11740 from "module_11740" /* 11740 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11747 */;
import _mod11854 from "module_11854" /* 11854 */;
import _mod11856 from "module_11856" /* 11856 */;
import _mod11857 from "module_11857" /* 11857 */;
import _mod11858 from "module_11858" /* 11858 */;
import _mod11859 from "module_11859" /* 11859 */;
import _mod11860 from "module_11860" /* 11860 */;
import _mod11861 from "module_11861" /* 11861 */;
import _mod11862 from "module_11862" /* 11862 */;
import { Chrono } from "module_11707" /* 11707 */;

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
  items = [new module_11740.default(flag2), , , , ];
  new module_11740.default(flag2);
  items[1] = new module_11854.default();
  new module_11854.default();
  items[2] = new module_11856.default();
  new module_11856.default();
  items[3] = new module_11859.default();
  new module_11859.default();
  items[4] = new module_11862.default();
  new module_11862.default();
  items1 = [new module_11857.default(), ];
  new module_11857.default();
  items1[1] = new module_11858.default();
  new module_11858.default();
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
  const _default = new module_11860.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11861.default();
  push2(_default1);
  return tmp;
}
const module_11740 = fn(_mod11740);
const module_11854 = fn(_mod11854);
const module_11856 = fn(_mod11856);
const module_11857 = fn(_mod11857);
const module_11858 = fn(_mod11858);
const module_11859 = fn(_mod11859);
const module_11860 = fn(_mod11860);
const module_11861 = fn(_mod11861);
const module_11862 = fn(_mod11862);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11860.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11861.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11707").Chrono(createConfiguration(true));
const Chrono_export = require("module_11707").Chrono;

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
