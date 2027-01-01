// Module ID: 12045
// Function ID: 12046
// Dependencies: [11899, 11906, 11908, 11932, 12046, 12048, 12049, 12050, 12051, 12052, 12053, 12054, 11939]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12045
import _mod11932 from "module_11932" /* 11932 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11939 */;
import _mod12046 from "module_12046" /* 12046 */;
import _mod12048 from "module_12048" /* 12048 */;
import _mod12049 from "module_12049" /* 12049 */;
import _mod12050 from "module_12050" /* 12050 */;
import _mod12051 from "module_12051" /* 12051 */;
import _mod12052 from "module_12052" /* 12052 */;
import _mod12053 from "module_12053" /* 12053 */;
import _mod12054 from "module_12054" /* 12054 */;
import { Chrono } from "module_11899" /* 11899 */;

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
  items = [new module_11932.default(flag2), , , , ];
  new module_11932.default(flag2);
  items[1] = new module_12046.default();
  new module_12046.default();
  items[2] = new module_12048.default();
  new module_12048.default();
  items[3] = new module_12051.default();
  new module_12051.default();
  items[4] = new module_12054.default();
  new module_12054.default();
  items1 = [new module_12049.default(), ];
  new module_12049.default();
  items1[1] = new module_12050.default();
  new module_12050.default();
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
  const _default = new module_12052.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_12053.default();
  push2(_default1);
  return tmp;
}
const module_11932 = fn(_mod11932);
const module_12046 = fn(_mod12046);
const module_12048 = fn(_mod12048);
const module_12049 = fn(_mod12049);
const module_12050 = fn(_mod12050);
const module_12051 = fn(_mod12051);
const module_12052 = fn(_mod12052);
const module_12053 = fn(_mod12053);
const module_12054 = fn(_mod12054);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_12052.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_12053.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11899").Chrono(createConfiguration(true));
const Chrono_export = require("module_11899").Chrono;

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
