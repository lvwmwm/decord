// Module ID: 11852
// Function ID: 11853
// Dependencies: [11706, 11713, 11715, 11739, 11853, 11855, 11856, 11857, 11858, 11859, 11860, 11861, 11746]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11852
import _mod11739 from "module_11739" /* 11739 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11746 */;
import _mod11853 from "module_11853" /* 11853 */;
import _mod11855 from "module_11855" /* 11855 */;
import _mod11856 from "module_11856" /* 11856 */;
import _mod11857 from "module_11857" /* 11857 */;
import _mod11858 from "module_11858" /* 11858 */;
import _mod11859 from "module_11859" /* 11859 */;
import _mod11860 from "module_11860" /* 11860 */;
import _mod11861 from "module_11861" /* 11861 */;
import { Chrono } from "module_11706" /* 11706 */;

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
  items = [new module_11739.default(flag2), , , , ];
  new module_11739.default(flag2);
  items[1] = new module_11853.default();
  new module_11853.default();
  items[2] = new module_11855.default();
  new module_11855.default();
  items[3] = new module_11858.default();
  new module_11858.default();
  items[4] = new module_11861.default();
  new module_11861.default();
  items1 = [new module_11856.default(), ];
  new module_11856.default();
  items1[1] = new module_11857.default();
  new module_11857.default();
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
  const _default = new module_11859.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11860.default();
  push2(_default1);
  return tmp;
}
const module_11739 = fn(_mod11739);
const module_11853 = fn(_mod11853);
const module_11855 = fn(_mod11855);
const module_11856 = fn(_mod11856);
const module_11857 = fn(_mod11857);
const module_11858 = fn(_mod11858);
const module_11859 = fn(_mod11859);
const module_11860 = fn(_mod11860);
const module_11861 = fn(_mod11861);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11859.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11860.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11706").Chrono(createConfiguration(true));
const Chrono_export = require("module_11706").Chrono;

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
