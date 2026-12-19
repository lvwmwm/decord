// Module ID: 11734
// Function ID: 11735
// Dependencies: [11544, 11551, 11553, 11577, 11589, 11735, 11737, 11738, 11739, 11584]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11734
import _mod11577 from "module_11577" /* 11577 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11584 */;
import _mod11589 from "module_11589" /* 11589 */;
import _mod11735 from "module_11735" /* 11735 */;
import _mod11737 from "module_11737" /* 11737 */;
import _mod11738 from "module_11738" /* 11738 */;
import _mod11739 from "module_11739" /* 11739 */;
import { Chrono } from "module_11544" /* 11544 */;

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
  items = [new module_11589.default(), , , , ];
  new module_11589.default();
  items[1] = new module_11577.default(flag);
  new module_11577.default(flag);
  items[2] = new module_11737.default();
  new module_11737.default();
  items[3] = new module_11735.default();
  new module_11735.default();
  items[4] = new module_11738.default();
  new module_11738.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11739.default();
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
  items = [new module_11589.default(), , , , ];
  new module_11589.default();
  items[1] = new module_11577.default(flag2);
  new module_11577.default(flag2);
  items[2] = new module_11737.default();
  new module_11737.default();
  items[3] = new module_11735.default();
  new module_11735.default();
  items[4] = new module_11738.default();
  new module_11738.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11577 = fn(_mod11577);
const module_11589 = fn(_mod11589);
const module_11735 = fn(_mod11735);
const module_11737 = fn(_mod11737);
const module_11738 = fn(_mod11738);
const module_11739 = fn(_mod11739);
const chrono = new require("module_11544").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11589.default();
items = [_default, , , , ];
const _default1 = new module_11577.default(true);
items[1] = _default1;
const _default2 = new module_11737.default();
items[2] = _default2;
const _default3 = new module_11735.default();
items[3] = _default3;
const _default4 = new module_11738.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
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
