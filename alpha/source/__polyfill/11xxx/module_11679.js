// Module ID: 11679
// Function ID: 11680
// Dependencies: [11587, 11594, 11596, 11680, 11681, 11682, 11683, 11620, 11684, 11686, 11687, 11688, 11689, 11690, 11691, 11692, 11693, 11694, 11695, 11696, 11627]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11679
import _mod11620 from "module_11620" /* 11620 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11627 */;
import _mod11680 from "module_11680" /* 11680 */;
import _mod11681 from "module_11681" /* 11681 */;
import _mod11682 from "module_11682" /* 11682 */;
import _mod11683 from "module_11683" /* 11683 */;
import _mod11684 from "module_11684" /* 11684 */;
import _mod11686 from "module_11686" /* 11686 */;
import _mod11687 from "module_11687" /* 11687 */;
import _mod11688 from "module_11688" /* 11688 */;
import _mod11689 from "module_11689" /* 11689 */;
import _mod11690 from "module_11690" /* 11690 */;
import _mod11691 from "module_11691" /* 11691 */;
import _mod11692 from "module_11692" /* 11692 */;
import _mod11693 from "module_11693" /* 11693 */;
import _mod11694 from "module_11694" /* 11694 */;
import _mod11695 from "module_11695" /* 11695 */;
import _mod11696 from "module_11696" /* 11696 */;

const require = globalThis.__r;

function createConfiguration(flag) {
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
  items = [new module_11620.default(flag2), , , , , , , , , ];
  new module_11620.default(flag2);
  items[1] = new module_11684.default();
  new module_11684.default();
  items[2] = new module_11687.default();
  new module_11687.default();
  items[3] = new module_11688.default();
  new module_11688.default();
  items[4] = new module_11686.default();
  new module_11686.default();
  items[5] = new module_11691.default();
  new module_11691.default();
  items[6] = new module_11689.default();
  new module_11689.default();
  items[7] = new module_11690.default(flag);
  new module_11690.default(flag);
  items[8] = new module_11695.default(flag);
  new module_11695.default(flag);
  items[9] = new module_11696.default(flag);
  new module_11696.default(flag);
  items1 = [new module_11681.default(), ];
  new module_11681.default();
  items1[1] = new module_11680.default();
  new module_11680.default();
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
  const _default = new module_11682.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11683.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11692.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11688.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11694.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_11693.default();
  unshift6(_default5);
  return tmp;
}
const module_11680 = fn(_mod11680);
const module_11681 = fn(_mod11681);
const module_11682 = fn(_mod11682);
const module_11683 = fn(_mod11683);
const module_11620 = fn(_mod11620);
const module_11684 = fn(_mod11684);
const module_11686 = fn(_mod11686);
const module_11687 = fn(_mod11687);
const module_11688 = fn(_mod11688);
const module_11689 = fn(_mod11689);
const module_11690 = fn(_mod11690);
const module_11691 = fn(_mod11691);
const module_11692 = fn(_mod11692);
const module_11693 = fn(_mod11693);
const module_11694 = fn(_mod11694);
const module_11695 = fn(_mod11695);
const module_11696 = fn(_mod11696);
const chrono = new require("module_11587").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11587").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11587").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
