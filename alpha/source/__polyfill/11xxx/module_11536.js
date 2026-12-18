// Module ID: 11536
// Function ID: 11537
// Dependencies: [11390, 11397, 11399, 11423, 11537, 11539, 11540, 11541, 11542, 11543, 11544, 11545, 11430]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11536
import _mod11423 from "module_11423" /* 11423 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11430 */;
import _mod11537 from "module_11537" /* 11537 */;
import _mod11539 from "module_11539" /* 11539 */;
import _mod11540 from "module_11540" /* 11540 */;
import _mod11541 from "module_11541" /* 11541 */;
import _mod11542 from "module_11542" /* 11542 */;
import _mod11543 from "module_11543" /* 11543 */;
import _mod11544 from "module_11544" /* 11544 */;
import _mod11545 from "module_11545" /* 11545 */;
import { Chrono } from "module_11390" /* 11390 */;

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
  items = [new module_11423.default(flag2), , , , ];
  new module_11423.default(flag2);
  items[1] = new module_11537.default();
  new module_11537.default();
  items[2] = new module_11539.default();
  new module_11539.default();
  items[3] = new module_11542.default();
  new module_11542.default();
  items[4] = new module_11545.default();
  new module_11545.default();
  items1 = [new module_11540.default(), ];
  new module_11540.default();
  items1[1] = new module_11541.default();
  new module_11541.default();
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
  const _default = new module_11543.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11544.default();
  push2(_default1);
  return tmp;
}
const module_11423 = fn(_mod11423);
const module_11537 = fn(_mod11537);
const module_11539 = fn(_mod11539);
const module_11540 = fn(_mod11540);
const module_11541 = fn(_mod11541);
const module_11542 = fn(_mod11542);
const module_11543 = fn(_mod11543);
const module_11544 = fn(_mod11544);
const module_11545 = fn(_mod11545);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11543.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11544.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11390").Chrono(createConfiguration(true));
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
export const casual = chrono;
export const strict = chrono1;
