// Module ID: 11634
// Function ID: 11635
// Dependencies: [11587, 11594, 11596, 11620, 11632, 11635, 11636, 11638, 11639, 11640, 11641, 11642, 11643, 11644, 11645, 11627]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11634
import _mod11620 from "module_11620" /* 11620 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11627 */;
import _mod11632 from "module_11632" /* 11632 */;
import _mod11635 from "module_11635" /* 11635 */;
import _mod11636 from "module_11636" /* 11636 */;
import _mod11638 from "module_11638" /* 11638 */;
import _mod11639 from "module_11639" /* 11639 */;
import _mod11640 from "module_11640" /* 11640 */;
import _mod11641 from "module_11641" /* 11641 */;
import _mod11642 from "module_11642" /* 11642 */;
import _mod11643 from "module_11643" /* 11643 */;
import _mod11644 from "module_11644" /* 11644 */;
import _mod11645 from "module_11645" /* 11645 */;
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
  items = [new module_11632.default(), , , , , , ];
  new module_11632.default();
  items[1] = new module_11620.default(flag2);
  new module_11620.default(flag2);
  items[2] = new module_11635.default();
  new module_11635.default();
  items[3] = new module_11638.default();
  new module_11638.default();
  items[4] = new module_11643.default();
  new module_11643.default();
  items[5] = new module_11636.default();
  new module_11636.default();
  items[6] = new module_11645.default();
  new module_11645.default();
  items1 = [new module_11639.default(), ];
  new module_11639.default();
  items1[1] = new module_11640.default();
  new module_11640.default();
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
  const _default = new module_11642.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11641.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11644.default();
  unshift3(_default2);
  return tmp;
}
const module_11620 = fn(_mod11620);
const module_11632 = fn(_mod11632);
const module_11635 = fn(_mod11635);
const module_11636 = fn(_mod11636);
const module_11638 = fn(_mod11638);
const module_11639 = fn(_mod11639);
const module_11640 = fn(_mod11640);
const module_11641 = fn(_mod11641);
const module_11642 = fn(_mod11642);
const module_11643 = fn(_mod11643);
const module_11644 = fn(_mod11644);
const module_11645 = fn(_mod11645);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11642.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11641.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11644.default();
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
