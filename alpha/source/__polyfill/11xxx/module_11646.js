// Module ID: 11646
// Function ID: 11647
// Dependencies: [11587, 11594, 11596, 11647, 11648, 11620, 11649, 11650, 11651, 11652, 11654, 11655, 11656, 11657, 11658, 11627]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11646
import _mod11620 from "module_11620" /* 11620 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11627 */;
import _mod11647 from "module_11647" /* 11647 */;
import _mod11648 from "module_11648" /* 11648 */;
import _mod11649 from "module_11649" /* 11649 */;
import _mod11650 from "module_11650" /* 11650 */;
import _mod11651 from "module_11651" /* 11651 */;
import _mod11652 from "module_11652" /* 11652 */;
import _mod11654 from "module_11654" /* 11654 */;
import _mod11655 from "module_11655" /* 11655 */;
import _mod11656 from "module_11656" /* 11656 */;
import _mod11657 from "module_11657" /* 11657 */;
import _mod11658 from "module_11658" /* 11658 */;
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
  items = [new module_11620.default(flag2), , , , , , ];
  new module_11620.default(flag2);
  items[1] = new module_11655.default();
  new module_11655.default();
  items[2] = new module_11649.default();
  new module_11649.default();
  items[3] = new module_11654.default();
  new module_11654.default();
  items[4] = new module_11656.default();
  new module_11656.default();
  items[5] = new module_11657.default();
  new module_11657.default();
  items[6] = new module_11652.default();
  new module_11652.default();
  items1 = [new module_11650.default(), ];
  new module_11650.default();
  items1[1] = new module_11651.default();
  new module_11651.default();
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
  const _default = new module_11647.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11648.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11658.default();
  unshift3(_default2);
  return tmp;
}
const module_11647 = fn(_mod11647);
const module_11648 = fn(_mod11648);
const module_11620 = fn(_mod11620);
const module_11649 = fn(_mod11649);
const module_11650 = fn(_mod11650);
const module_11651 = fn(_mod11651);
const module_11652 = fn(_mod11652);
const module_11654 = fn(_mod11654);
const module_11655 = fn(_mod11655);
const module_11656 = fn(_mod11656);
const module_11657 = fn(_mod11657);
const module_11658 = fn(_mod11658);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11647.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11648.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11658.default();
unshift3(_default2);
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
