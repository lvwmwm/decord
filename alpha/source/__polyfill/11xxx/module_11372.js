// Module ID: 11372
// Function ID: 11373
// Dependencies: [11182, 11189, 11191, 11215, 11227, 11373, 11375, 11376, 11377, 11222]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11372
import _mod11215 from "module_11215" /* 11215 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11222 */;
import _mod11227 from "module_11227" /* 11227 */;
import _mod11373 from "module_11373" /* 11373 */;
import _mod11375 from "module_11375" /* 11375 */;
import _mod11376 from "module_11376" /* 11376 */;
import _mod11377 from "module_11377" /* 11377 */;
import { Chrono } from "module_11182" /* 11182 */;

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
  items = [new module_11227.default(), , , , ];
  new module_11227.default();
  items[1] = new module_11215.default(flag);
  new module_11215.default(flag);
  items[2] = new module_11375.default();
  new module_11375.default();
  items[3] = new module_11373.default();
  new module_11373.default();
  items[4] = new module_11376.default();
  new module_11376.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11377.default();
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
  items = [new module_11227.default(), , , , ];
  new module_11227.default();
  items[1] = new module_11215.default(flag2);
  new module_11215.default(flag2);
  items[2] = new module_11375.default();
  new module_11375.default();
  items[3] = new module_11373.default();
  new module_11373.default();
  items[4] = new module_11376.default();
  new module_11376.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11215 = fn(_mod11215);
const module_11227 = fn(_mod11227);
const module_11373 = fn(_mod11373);
const module_11375 = fn(_mod11375);
const module_11376 = fn(_mod11376);
const module_11377 = fn(_mod11377);
const chrono = new require("module_11182").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11227.default();
items = [_default, , , , ];
const _default1 = new module_11215.default(true);
items[1] = _default1;
const _default2 = new module_11375.default();
items[2] = _default2;
const _default3 = new module_11373.default();
items[3] = _default3;
const _default4 = new module_11376.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
const Chrono_export = require("module_11182").Chrono;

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
