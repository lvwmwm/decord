// Module ID: 11204
// Function ID: 11205
// Dependencies: [11145, 11152, 11154, 11205, 11206, 11178, 11207, 11208, 11209, 11210, 11212, 11213, 11214, 11215, 11216, 11185]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11204
import _mod11178 from "module_11178" /* 11178 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11185 */;
import _mod11205 from "module_11205" /* 11205 */;
import _mod11206 from "module_11206" /* 11206 */;
import _mod11207 from "module_11207" /* 11207 */;
import _mod11208 from "module_11208" /* 11208 */;
import _mod11209 from "module_11209" /* 11209 */;
import _mod11210 from "module_11210" /* 11210 */;
import _mod11212 from "module_11212" /* 11212 */;
import _mod11213 from "module_11213" /* 11213 */;
import _mod11214 from "module_11214" /* 11214 */;
import _mod11215 from "module_11215" /* 11215 */;
import _mod11216 from "module_11216" /* 11216 */;
import { Chrono } from "module_11145" /* 11145 */;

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
  items = [new module_11178.default(flag2), , , , , , ];
  new module_11178.default(flag2);
  items[1] = new module_11213.default();
  new module_11213.default();
  items[2] = new module_11207.default();
  new module_11207.default();
  items[3] = new module_11212.default();
  new module_11212.default();
  items[4] = new module_11214.default();
  new module_11214.default();
  items[5] = new module_11215.default();
  new module_11215.default();
  items[6] = new module_11210.default();
  new module_11210.default();
  items1 = [new module_11208.default(), ];
  new module_11208.default();
  items1[1] = new module_11209.default();
  new module_11209.default();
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
  const _default = new module_11205.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11206.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11216.default();
  unshift3(_default2);
  return tmp;
}
const module_11205 = fn(_mod11205);
const module_11206 = fn(_mod11206);
const module_11178 = fn(_mod11178);
const module_11207 = fn(_mod11207);
const module_11208 = fn(_mod11208);
const module_11209 = fn(_mod11209);
const module_11210 = fn(_mod11210);
const module_11212 = fn(_mod11212);
const module_11213 = fn(_mod11213);
const module_11214 = fn(_mod11214);
const module_11215 = fn(_mod11215);
const module_11216 = fn(_mod11216);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11205.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11206.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11216.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11145").Chrono(createConfiguration(true));
const Chrono_export = require("module_11145").Chrono;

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
