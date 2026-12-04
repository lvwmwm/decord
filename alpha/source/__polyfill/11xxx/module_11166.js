// Module ID: 11166
// Function ID: 11167
// Dependencies: [11167, 11169, 11170, 11171, 11172, 11173, 11174, 11094, 11101, 11103, 11175, 11176, 11140, 11134]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11166
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11134 */;
import _mod11140 from "module_11140" /* 11140 */;
import _mod11167 from "module_11167" /* 11167 */;
import _mod11169 from "module_11169" /* 11169 */;
import _mod11170 from "module_11170" /* 11170 */;
import _mod11171 from "module_11171" /* 11171 */;
import _mod11172 from "module_11172" /* 11172 */;
import _mod11173 from "module_11173" /* 11173 */;
import _mod11174 from "module_11174" /* 11174 */;
import _mod11175 from "module_11175" /* 11175 */;
import _mod11176 from "module_11176" /* 11176 */;
import { Chrono } from "module_11094" /* 11094 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11167.default(), , , , ];
  new module_11167.default();
  items[1] = new module_11171.default();
  new module_11171.default();
  items[2] = new module_11176.default();
  new module_11176.default();
  items[3] = new module_11172.default();
  new module_11172.default();
  items[4] = new module_11173.default();
  new module_11173.default();
  items1 = [new module_11175.default(), , ];
  new module_11175.default();
  items1[1] = new module_11174.default();
  new module_11174.default();
  items1[2] = new module_11169.default();
  new module_11169.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11140.default));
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
  const _default = new module_11170.default();
  unshift(_default);
  return tmp;
}
const module_11167 = fn(_mod11167);
const module_11169 = fn(_mod11169);
const module_11170 = fn(_mod11170);
const module_11171 = fn(_mod11171);
const module_11172 = fn(_mod11172);
const module_11173 = fn(_mod11173);
const module_11174 = fn(_mod11174);
const module_11175 = fn(_mod11175);
const module_11176 = fn(_mod11176);
const module_11140 = fn(_mod11140);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11170.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11094").Chrono(createConfiguration(true));
const Chrono_export = require("module_11094").Chrono;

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
