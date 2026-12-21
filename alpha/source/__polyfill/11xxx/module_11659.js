// Module ID: 11659
// Function ID: 11660
// Dependencies: [11660, 11662, 11663, 11664, 11665, 11666, 11667, 11587, 11594, 11596, 11668, 11669, 11633, 11627]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11659
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11627 */;
import _mod11633 from "module_11633" /* 11633 */;
import _mod11660 from "module_11660" /* 11660 */;
import _mod11662 from "module_11662" /* 11662 */;
import _mod11663 from "module_11663" /* 11663 */;
import _mod11664 from "module_11664" /* 11664 */;
import _mod11665 from "module_11665" /* 11665 */;
import _mod11666 from "module_11666" /* 11666 */;
import _mod11667 from "module_11667" /* 11667 */;
import _mod11668 from "module_11668" /* 11668 */;
import _mod11669 from "module_11669" /* 11669 */;
import { Chrono } from "module_11587" /* 11587 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11660.default(), , , , ];
  new module_11660.default();
  items[1] = new module_11664.default();
  new module_11664.default();
  items[2] = new module_11669.default();
  new module_11669.default();
  items[3] = new module_11665.default();
  new module_11665.default();
  items[4] = new module_11666.default();
  new module_11666.default();
  items1 = [new module_11668.default(), , ];
  new module_11668.default();
  items1[1] = new module_11667.default();
  new module_11667.default();
  items1[2] = new module_11662.default();
  new module_11662.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11633.default));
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
  const tmp = createConfiguration(false);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11663.default();
  unshift(_default);
  return tmp;
}
const module_11660 = fn(_mod11660);
const module_11662 = fn(_mod11662);
const module_11663 = fn(_mod11663);
const module_11664 = fn(_mod11664);
const module_11665 = fn(_mod11665);
const module_11666 = fn(_mod11666);
const module_11667 = fn(_mod11667);
const module_11668 = fn(_mod11668);
const module_11669 = fn(_mod11669);
const module_11633 = fn(_mod11633);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11663.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11587").Chrono(createConfiguration(true));
const Chrono_export = require("module_11587").Chrono;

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
