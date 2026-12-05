// Module ID: 11178
// Function ID: 11179
// Dependencies: [11095, 11102, 11104, 11128, 11179, 11181, 11182, 11183, 11184, 11185, 11186, 11135]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11178
import _mod11128 from "module_11128" /* 11128 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11135 */;
import _mod11179 from "module_11179" /* 11179 */;
import _mod11181 from "module_11181" /* 11181 */;
import _mod11182 from "module_11182" /* 11182 */;
import _mod11183 from "module_11183" /* 11183 */;
import _mod11184 from "module_11184" /* 11184 */;
import _mod11185 from "module_11185" /* 11185 */;
import _mod11186 from "module_11186" /* 11186 */;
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
  items = [new module_11128.default(flag2), , , ];
  new module_11128.default(flag2);
  items[1] = new module_11179.default();
  new module_11179.default();
  items[2] = new module_11181.default();
  new module_11181.default();
  items[3] = new module_11184.default();
  new module_11184.default();
  items1 = [new module_11182.default(), ];
  new module_11182.default();
  items1[1] = new module_11183.default();
  new module_11183.default();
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
  const _default = new module_11185.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11186.default();
  push2(_default1);
  return tmp;
}
const module_11128 = fn(_mod11128);
const module_11179 = fn(_mod11179);
const module_11181 = fn(_mod11181);
const module_11182 = fn(_mod11182);
const module_11183 = fn(_mod11183);
const module_11184 = fn(_mod11184);
const module_11185 = fn(_mod11185);
const module_11186 = fn(_mod11186);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11185.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11186.default();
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
