// Module ID: 11154
// Function ID: 11155
// Dependencies: [11095, 11102, 11104, 11155, 11156, 11128, 11157, 11158, 11159, 11160, 11162, 11163, 11164, 11165, 11166, 11135]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11154
import _mod11128 from "module_11128" /* 11128 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11135 */;
import _mod11155 from "module_11155" /* 11155 */;
import _mod11156 from "module_11156" /* 11156 */;
import _mod11157 from "module_11157" /* 11157 */;
import _mod11158 from "module_11158" /* 11158 */;
import _mod11159 from "module_11159" /* 11159 */;
import _mod11160 from "module_11160" /* 11160 */;
import _mod11162 from "module_11162" /* 11162 */;
import _mod11163 from "module_11163" /* 11163 */;
import _mod11164 from "module_11164" /* 11164 */;
import _mod11165 from "module_11165" /* 11165 */;
import _mod11166 from "module_11166" /* 11166 */;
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
  items = [new module_11128.default(flag2), , , , , , ];
  new module_11128.default(flag2);
  items[1] = new module_11163.default();
  new module_11163.default();
  items[2] = new module_11157.default();
  new module_11157.default();
  items[3] = new module_11162.default();
  new module_11162.default();
  items[4] = new module_11164.default();
  new module_11164.default();
  items[5] = new module_11165.default();
  new module_11165.default();
  items[6] = new module_11160.default();
  new module_11160.default();
  items1 = [new module_11158.default(), ];
  new module_11158.default();
  items1[1] = new module_11159.default();
  new module_11159.default();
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
  const _default = new module_11155.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11156.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11166.default();
  unshift3(_default2);
  return tmp;
}
const module_11155 = fn(_mod11155);
const module_11156 = fn(_mod11156);
const module_11128 = fn(_mod11128);
const module_11157 = fn(_mod11157);
const module_11158 = fn(_mod11158);
const module_11159 = fn(_mod11159);
const module_11160 = fn(_mod11160);
const module_11162 = fn(_mod11162);
const module_11163 = fn(_mod11163);
const module_11164 = fn(_mod11164);
const module_11165 = fn(_mod11165);
const module_11166 = fn(_mod11166);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11155.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11156.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11166.default();
unshift3(_default2);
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
