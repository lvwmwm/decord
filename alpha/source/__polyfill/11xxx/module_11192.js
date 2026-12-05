// Module ID: 11192
// Function ID: 11193
// Dependencies: [11145, 11152, 11154, 11178, 11190, 11193, 11194, 11196, 11197, 11198, 11199, 11200, 11201, 11202, 11203, 11185]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11192
import _mod11178 from "module_11178" /* 11178 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11185 */;
import _mod11190 from "module_11190" /* 11190 */;
import _mod11193 from "module_11193" /* 11193 */;
import _mod11194 from "module_11194" /* 11194 */;
import _mod11196 from "module_11196" /* 11196 */;
import _mod11197 from "module_11197" /* 11197 */;
import _mod11198 from "module_11198" /* 11198 */;
import _mod11199 from "module_11199" /* 11199 */;
import _mod11200 from "module_11200" /* 11200 */;
import _mod11201 from "module_11201" /* 11201 */;
import _mod11202 from "module_11202" /* 11202 */;
import _mod11203 from "module_11203" /* 11203 */;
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
  items = [new module_11190.default(), , , , , , ];
  new module_11190.default();
  items[1] = new module_11178.default(flag2);
  new module_11178.default(flag2);
  items[2] = new module_11193.default();
  new module_11193.default();
  items[3] = new module_11196.default();
  new module_11196.default();
  items[4] = new module_11201.default();
  new module_11201.default();
  items[5] = new module_11194.default();
  new module_11194.default();
  items[6] = new module_11203.default();
  new module_11203.default();
  items1 = [new module_11197.default(), ];
  new module_11197.default();
  items1[1] = new module_11198.default();
  new module_11198.default();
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
  const _default = new module_11200.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11199.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11202.default();
  unshift3(_default2);
  return tmp;
}
const module_11178 = fn(_mod11178);
const module_11190 = fn(_mod11190);
const module_11193 = fn(_mod11193);
const module_11194 = fn(_mod11194);
const module_11196 = fn(_mod11196);
const module_11197 = fn(_mod11197);
const module_11198 = fn(_mod11198);
const module_11199 = fn(_mod11199);
const module_11200 = fn(_mod11200);
const module_11201 = fn(_mod11201);
const module_11202 = fn(_mod11202);
const module_11203 = fn(_mod11203);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11200.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11199.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11202.default();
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
