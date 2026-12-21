// Module ID: 11670
// Function ID: 11671
// Dependencies: [11587, 11594, 11596, 11620, 11671, 11673, 11674, 11675, 11676, 11677, 11678, 11627]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11670
import _mod11620 from "module_11620" /* 11620 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11627 */;
import _mod11671 from "module_11671" /* 11671 */;
import _mod11673 from "module_11673" /* 11673 */;
import _mod11674 from "module_11674" /* 11674 */;
import _mod11675 from "module_11675" /* 11675 */;
import _mod11676 from "module_11676" /* 11676 */;
import _mod11677 from "module_11677" /* 11677 */;
import _mod11678 from "module_11678" /* 11678 */;
import { Chrono } from "module_11587" /* 11587 */;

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
  items = [new module_11620.default(flag2), , , ];
  new module_11620.default(flag2);
  items[1] = new module_11671.default();
  new module_11671.default();
  items[2] = new module_11673.default();
  new module_11673.default();
  items[3] = new module_11676.default();
  new module_11676.default();
  items1 = [new module_11674.default(), ];
  new module_11674.default();
  items1[1] = new module_11675.default();
  new module_11675.default();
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
  const _default = new module_11677.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11678.default();
  push2(_default1);
  return tmp;
}
const module_11620 = fn(_mod11620);
const module_11671 = fn(_mod11671);
const module_11673 = fn(_mod11673);
const module_11674 = fn(_mod11674);
const module_11675 = fn(_mod11675);
const module_11676 = fn(_mod11676);
const module_11677 = fn(_mod11677);
const module_11678 = fn(_mod11678);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11677.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11678.default();
push2(_default1);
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
