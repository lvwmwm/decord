// Module ID: 12078
// Function ID: 12079
// Dependencies: [11888, 11895, 11897, 11921, 11933, 12079, 12081, 12082, 12083, 11928]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 12078
import _mod11921 from "module_11921" /* 11921 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11928 */;
import _mod11933 from "module_11933" /* 11933 */;
import _mod12079 from "module_12079" /* 12079 */;
import _mod12081 from "module_12081" /* 12081 */;
import _mod12082 from "module_12082" /* 12082 */;
import _mod12083 from "module_12083" /* 12083 */;
import { Chrono } from "module_11888" /* 11888 */;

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
  items = [new module_11933.default(), , , , ];
  new module_11933.default();
  items[1] = new module_11921.default(flag);
  new module_11921.default(flag);
  items[2] = new module_12081.default();
  new module_12081.default();
  items[3] = new module_12079.default();
  new module_12079.default();
  items[4] = new module_12082.default();
  new module_12082.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_12083.default();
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
  items = [new module_11933.default(), , , , ];
  new module_11933.default();
  items[1] = new module_11921.default(flag2);
  new module_11921.default(flag2);
  items[2] = new module_12081.default();
  new module_12081.default();
  items[3] = new module_12079.default();
  new module_12079.default();
  items[4] = new module_12082.default();
  new module_12082.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11921 = fn(_mod11921);
const module_11933 = fn(_mod11933);
const module_12079 = fn(_mod12079);
const module_12081 = fn(_mod12081);
const module_12082 = fn(_mod12082);
const module_12083 = fn(_mod12083);
const chrono = new require("module_11888").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11933.default();
items = [_default, , , , ];
const _default1 = new module_11921.default(true);
items[1] = _default1;
const _default2 = new module_12081.default();
items[2] = _default2;
const _default3 = new module_12079.default();
items[3] = _default3;
const _default4 = new module_12082.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
const Chrono_export = require("module_11888").Chrono;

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
