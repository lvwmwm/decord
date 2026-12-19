// Module ID: 11690
// Function ID: 11691
// Dependencies: [11544, 11551, 11553, 11577, 11691, 11693, 11694, 11695, 11696, 11697, 11698, 11699, 11584]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11690
import _mod11577 from "module_11577" /* 11577 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11584 */;
import _mod11691 from "module_11691" /* 11691 */;
import _mod11693 from "module_11693" /* 11693 */;
import _mod11694 from "module_11694" /* 11694 */;
import _mod11695 from "module_11695" /* 11695 */;
import _mod11696 from "module_11696" /* 11696 */;
import _mod11697 from "module_11697" /* 11697 */;
import _mod11698 from "module_11698" /* 11698 */;
import _mod11699 from "module_11699" /* 11699 */;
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
  items = [new module_11577.default(flag2), , , , ];
  new module_11577.default(flag2);
  items[1] = new module_11691.default();
  new module_11691.default();
  items[2] = new module_11693.default();
  new module_11693.default();
  items[3] = new module_11696.default();
  new module_11696.default();
  items[4] = new module_11699.default();
  new module_11699.default();
  items1 = [new module_11694.default(), ];
  new module_11694.default();
  items1[1] = new module_11695.default();
  new module_11695.default();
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
  const _default = new module_11697.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11698.default();
  push2(_default1);
  return tmp;
}
const module_11577 = fn(_mod11577);
const module_11691 = fn(_mod11691);
const module_11693 = fn(_mod11693);
const module_11694 = fn(_mod11694);
const module_11695 = fn(_mod11695);
const module_11696 = fn(_mod11696);
const module_11697 = fn(_mod11697);
const module_11698 = fn(_mod11698);
const module_11699 = fn(_mod11699);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11697.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11698.default();
push2(_default1);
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
