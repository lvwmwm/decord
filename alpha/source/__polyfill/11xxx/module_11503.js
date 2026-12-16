// Module ID: 11503
// Function ID: 11504
// Dependencies: [11357, 11364, 11366, 11390, 11504, 11506, 11507, 11508, 11509, 11510, 11511, 11512, 11397]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11503
import _mod11390 from "module_11390" /* 11390 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11397 */;
import _mod11504 from "module_11504" /* 11504 */;
import _mod11506 from "module_11506" /* 11506 */;
import _mod11507 from "module_11507" /* 11507 */;
import _mod11508 from "module_11508" /* 11508 */;
import _mod11509 from "module_11509" /* 11509 */;
import _mod11510 from "module_11510" /* 11510 */;
import _mod11511 from "module_11511" /* 11511 */;
import _mod11512 from "module_11512" /* 11512 */;
import { Chrono } from "module_11357" /* 11357 */;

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
  items = [new module_11390.default(flag2), , , , ];
  new module_11390.default(flag2);
  items[1] = new module_11504.default();
  new module_11504.default();
  items[2] = new module_11506.default();
  new module_11506.default();
  items[3] = new module_11509.default();
  new module_11509.default();
  items[4] = new module_11512.default();
  new module_11512.default();
  items1 = [new module_11507.default(), ];
  new module_11507.default();
  items1[1] = new module_11508.default();
  new module_11508.default();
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
  const _default = new module_11510.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11511.default();
  push2(_default1);
  return tmp;
}
const module_11390 = fn(_mod11390);
const module_11504 = fn(_mod11504);
const module_11506 = fn(_mod11506);
const module_11507 = fn(_mod11507);
const module_11508 = fn(_mod11508);
const module_11509 = fn(_mod11509);
const module_11510 = fn(_mod11510);
const module_11511 = fn(_mod11511);
const module_11512 = fn(_mod11512);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11510.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11511.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11357").Chrono(createConfiguration(true));
const Chrono_export = require("module_11357").Chrono;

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
