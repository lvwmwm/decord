// Module ID: 11241
// Function ID: 11242
// Dependencies: [11095, 11102, 11104, 11128, 11242, 11244, 11245, 11246, 11247, 11248, 11249, 11250, 11135]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11241
import _mod11128 from "module_11128" /* 11128 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11135 */;
import _mod11242 from "module_11242" /* 11242 */;
import _mod11244 from "module_11244" /* 11244 */;
import _mod11245 from "module_11245" /* 11245 */;
import _mod11246 from "module_11246" /* 11246 */;
import _mod11247 from "module_11247" /* 11247 */;
import _mod11248 from "module_11248" /* 11248 */;
import _mod11249 from "module_11249" /* 11249 */;
import _mod11250 from "module_11250" /* 11250 */;
import { Chrono } from "module_11095" /* 11095 */;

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
  items = [new module_11128.default(flag2), , , , ];
  new module_11128.default(flag2);
  items[1] = new module_11242.default();
  new module_11242.default();
  items[2] = new module_11244.default();
  new module_11244.default();
  items[3] = new module_11247.default();
  new module_11247.default();
  items[4] = new module_11250.default();
  new module_11250.default();
  items1 = [new module_11245.default(), ];
  new module_11245.default();
  items1[1] = new module_11246.default();
  new module_11246.default();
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
  const _default = new module_11248.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11249.default();
  push2(_default1);
  return tmp;
}
const module_11128 = fn(_mod11128);
const module_11242 = fn(_mod11242);
const module_11244 = fn(_mod11244);
const module_11245 = fn(_mod11245);
const module_11246 = fn(_mod11246);
const module_11247 = fn(_mod11247);
const module_11248 = fn(_mod11248);
const module_11249 = fn(_mod11249);
const module_11250 = fn(_mod11250);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11248.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11249.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11095").Chrono(createConfiguration(true));
const Chrono_export = require("module_11095").Chrono;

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
