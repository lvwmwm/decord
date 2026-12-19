// Module ID: 11603
// Function ID: 11604
// Dependencies: [11544, 11551, 11553, 11604, 11605, 11577, 11606, 11607, 11608, 11609, 11611, 11612, 11613, 11614, 11615, 11584]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11603
import _mod11577 from "module_11577" /* 11577 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11584 */;
import _mod11604 from "module_11604" /* 11604 */;
import _mod11605 from "module_11605" /* 11605 */;
import _mod11606 from "module_11606" /* 11606 */;
import _mod11607 from "module_11607" /* 11607 */;
import _mod11608 from "module_11608" /* 11608 */;
import _mod11609 from "module_11609" /* 11609 */;
import _mod11611 from "module_11611" /* 11611 */;
import _mod11612 from "module_11612" /* 11612 */;
import _mod11613 from "module_11613" /* 11613 */;
import _mod11614 from "module_11614" /* 11614 */;
import _mod11615 from "module_11615" /* 11615 */;
import { Chrono } from "module_11544" /* 11544 */;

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
  items = [new module_11577.default(flag2), , , , , , ];
  new module_11577.default(flag2);
  items[1] = new module_11612.default();
  new module_11612.default();
  items[2] = new module_11606.default();
  new module_11606.default();
  items[3] = new module_11611.default();
  new module_11611.default();
  items[4] = new module_11613.default();
  new module_11613.default();
  items[5] = new module_11614.default();
  new module_11614.default();
  items[6] = new module_11609.default();
  new module_11609.default();
  items1 = [new module_11607.default(), ];
  new module_11607.default();
  items1[1] = new module_11608.default();
  new module_11608.default();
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
  const _default = new module_11604.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11605.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11615.default();
  unshift3(_default2);
  return tmp;
}
const module_11604 = fn(_mod11604);
const module_11605 = fn(_mod11605);
const module_11577 = fn(_mod11577);
const module_11606 = fn(_mod11606);
const module_11607 = fn(_mod11607);
const module_11608 = fn(_mod11608);
const module_11609 = fn(_mod11609);
const module_11611 = fn(_mod11611);
const module_11612 = fn(_mod11612);
const module_11613 = fn(_mod11613);
const module_11614 = fn(_mod11614);
const module_11615 = fn(_mod11615);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11604.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11605.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11615.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11544").Chrono(createConfiguration(true));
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
