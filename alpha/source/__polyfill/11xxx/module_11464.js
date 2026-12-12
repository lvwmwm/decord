// Module ID: 11464
// Function ID: 11465
// Dependencies: [11274, 11281, 11283, 11307, 11319, 11465, 11467, 11468, 11469, 11314]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11464
import _mod11307 from "module_11307" /* 11307 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11314 */;
import _mod11319 from "module_11319" /* 11319 */;
import _mod11465 from "module_11465" /* 11465 */;
import _mod11467 from "module_11467" /* 11467 */;
import _mod11468 from "module_11468" /* 11468 */;
import _mod11469 from "module_11469" /* 11469 */;
import { Chrono } from "module_11274" /* 11274 */;

const require = globalThis.__r;

let items;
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
  let items;
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: [] };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11319.default(), , , , ];
  new module_11319.default();
  items[1] = new module_11307.default(flag);
  new module_11307.default(flag);
  items[2] = new module_11467.default();
  new module_11467.default();
  items[3] = new module_11465.default();
  new module_11465.default();
  items[4] = new module_11468.default();
  new module_11468.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11469.default();
  unshift(_default5);
  return result;
}
function createConfiguration(flag) {
  let items;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = arg1;
  if (arg1 === undefined) {
    flag2 = true;
  }
  const obj = { parsers: items, refiners: [] };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11319.default(), , , , ];
  new module_11319.default();
  items[1] = new module_11307.default(flag2);
  new module_11307.default(flag2);
  items[2] = new module_11467.default();
  new module_11467.default();
  items[3] = new module_11465.default();
  new module_11465.default();
  items[4] = new module_11468.default();
  new module_11468.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11307 = fn(_mod11307);
const module_11319 = fn(_mod11319);
const module_11465 = fn(_mod11465);
const module_11467 = fn(_mod11467);
const module_11468 = fn(_mod11468);
const module_11469 = fn(_mod11469);
const chrono = new require("module_11274").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11319.default();
items = [_default, , , , ];
const _default1 = new module_11307.default(true);
items[1] = _default1;
const _default2 = new module_11467.default();
items[2] = _default2;
const _default3 = new module_11465.default();
items[3] = _default3;
const _default4 = new module_11468.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
const Chrono_export = require("module_11274").Chrono;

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
