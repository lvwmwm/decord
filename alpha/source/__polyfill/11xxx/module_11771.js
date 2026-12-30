// Module ID: 11771
// Function ID: 11772
// Dependencies: [11724, 11731, 11733, 11757, 11769, 11772, 11773, 11775, 11776, 11777, 11778, 11779, 11780, 11781, 11782, 11764]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11771
import _mod11757 from "module_11757" /* 11757 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11764 */;
import _mod11769 from "module_11769" /* 11769 */;
import _mod11772 from "module_11772" /* 11772 */;
import _mod11773 from "module_11773" /* 11773 */;
import _mod11775 from "module_11775" /* 11775 */;
import _mod11776 from "module_11776" /* 11776 */;
import _mod11777 from "module_11777" /* 11777 */;
import _mod11778 from "module_11778" /* 11778 */;
import _mod11779 from "module_11779" /* 11779 */;
import _mod11780 from "module_11780" /* 11780 */;
import _mod11781 from "module_11781" /* 11781 */;
import _mod11782 from "module_11782" /* 11782 */;
import { Chrono } from "module_11724" /* 11724 */;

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
  items = [new module_11769.default(), , , , , , ];
  new module_11769.default();
  items[1] = new module_11757.default(flag2);
  new module_11757.default(flag2);
  items[2] = new module_11772.default();
  new module_11772.default();
  items[3] = new module_11775.default();
  new module_11775.default();
  items[4] = new module_11780.default();
  new module_11780.default();
  items[5] = new module_11773.default();
  new module_11773.default();
  items[6] = new module_11782.default();
  new module_11782.default();
  items1 = [new module_11776.default(), ];
  new module_11776.default();
  items1[1] = new module_11777.default();
  new module_11777.default();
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
  const _default = new module_11779.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11778.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11781.default();
  unshift3(_default2);
  return tmp;
}
const module_11757 = fn(_mod11757);
const module_11769 = fn(_mod11769);
const module_11772 = fn(_mod11772);
const module_11773 = fn(_mod11773);
const module_11775 = fn(_mod11775);
const module_11776 = fn(_mod11776);
const module_11777 = fn(_mod11777);
const module_11778 = fn(_mod11778);
const module_11779 = fn(_mod11779);
const module_11780 = fn(_mod11780);
const module_11781 = fn(_mod11781);
const module_11782 = fn(_mod11782);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11779.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11778.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11781.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11724").Chrono(createConfiguration(true));
const Chrono_export = require("module_11724").Chrono;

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
