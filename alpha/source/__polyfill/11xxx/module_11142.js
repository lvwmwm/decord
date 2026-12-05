// Module ID: 11142
// Function ID: 11143
// Dependencies: [11095, 11102, 11104, 11128, 11140, 11143, 11144, 11146, 11147, 11148, 11149, 11150, 11151, 11152, 11153, 11135]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11142
import _mod11128 from "module_11128" /* 11128 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11135 */;
import _mod11140 from "module_11140" /* 11140 */;
import _mod11143 from "module_11143" /* 11143 */;
import _mod11144 from "module_11144" /* 11144 */;
import _mod11146 from "module_11146" /* 11146 */;
import _mod11147 from "module_11147" /* 11147 */;
import _mod11148 from "module_11148" /* 11148 */;
import _mod11149 from "module_11149" /* 11149 */;
import _mod11150 from "module_11150" /* 11150 */;
import _mod11151 from "module_11151" /* 11151 */;
import _mod11152 from "module_11152" /* 11152 */;
import _mod11153 from "module_11153" /* 11153 */;
import { Chrono } from "module_11095" /* 11095 */;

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
  items = [new module_11140.default(), , , , , , ];
  new module_11140.default();
  items[1] = new module_11128.default(flag2);
  new module_11128.default(flag2);
  items[2] = new module_11143.default();
  new module_11143.default();
  items[3] = new module_11146.default();
  new module_11146.default();
  items[4] = new module_11151.default();
  new module_11151.default();
  items[5] = new module_11144.default();
  new module_11144.default();
  items[6] = new module_11153.default();
  new module_11153.default();
  items1 = [new module_11147.default(), ];
  new module_11147.default();
  items1[1] = new module_11148.default();
  new module_11148.default();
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
  const _default = new module_11150.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11149.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11152.default();
  unshift3(_default2);
  return tmp;
}
const module_11128 = fn(_mod11128);
const module_11140 = fn(_mod11140);
const module_11143 = fn(_mod11143);
const module_11144 = fn(_mod11144);
const module_11146 = fn(_mod11146);
const module_11147 = fn(_mod11147);
const module_11148 = fn(_mod11148);
const module_11149 = fn(_mod11149);
const module_11150 = fn(_mod11150);
const module_11151 = fn(_mod11151);
const module_11152 = fn(_mod11152);
const module_11153 = fn(_mod11153);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11150.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11149.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11152.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11095").Chrono(createConfiguration(true));
const Chrono_export = require("module_11095").Chrono;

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
