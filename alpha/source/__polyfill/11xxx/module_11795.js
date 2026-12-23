// Module ID: 11795
// Function ID: 11796
// Dependencies: [11703, 11710, 11712, 11796, 11797, 11798, 11799, 11736, 11800, 11802, 11803, 11804, 11805, 11806, 11807, 11808, 11809, 11810, 11811, 11812, 11743]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11795
import _mod11736 from "module_11736" /* 11736 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11743 */;
import _mod11796 from "module_11796" /* 11796 */;
import _mod11797 from "module_11797" /* 11797 */;
import _mod11798 from "module_11798" /* 11798 */;
import _mod11799 from "module_11799" /* 11799 */;
import _mod11800 from "module_11800" /* 11800 */;
import _mod11802 from "module_11802" /* 11802 */;
import _mod11803 from "module_11803" /* 11803 */;
import _mod11804 from "module_11804" /* 11804 */;
import _mod11805 from "module_11805" /* 11805 */;
import _mod11806 from "module_11806" /* 11806 */;
import _mod11807 from "module_11807" /* 11807 */;
import _mod11808 from "module_11808" /* 11808 */;
import _mod11809 from "module_11809" /* 11809 */;
import _mod11810 from "module_11810" /* 11810 */;
import _mod11811 from "module_11811" /* 11811 */;
import _mod11812 from "module_11812" /* 11812 */;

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
  items = [new module_11736.default(flag2), , , , , , , , , ];
  new module_11736.default(flag2);
  items[1] = new module_11800.default();
  new module_11800.default();
  items[2] = new module_11803.default();
  new module_11803.default();
  items[3] = new module_11804.default();
  new module_11804.default();
  items[4] = new module_11802.default();
  new module_11802.default();
  items[5] = new module_11807.default();
  new module_11807.default();
  items[6] = new module_11805.default();
  new module_11805.default();
  items[7] = new module_11806.default(flag);
  new module_11806.default(flag);
  items[8] = new module_11811.default(flag);
  new module_11811.default(flag);
  items[9] = new module_11812.default(flag);
  new module_11812.default(flag);
  items1 = [new module_11797.default(), ];
  new module_11797.default();
  items1[1] = new module_11796.default();
  new module_11796.default();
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
  const _default = new module_11798.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11799.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11808.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11804.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11810.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_11809.default();
  unshift6(_default5);
  return tmp;
}
const module_11796 = fn(_mod11796);
const module_11797 = fn(_mod11797);
const module_11798 = fn(_mod11798);
const module_11799 = fn(_mod11799);
const module_11736 = fn(_mod11736);
const module_11800 = fn(_mod11800);
const module_11802 = fn(_mod11802);
const module_11803 = fn(_mod11803);
const module_11804 = fn(_mod11804);
const module_11805 = fn(_mod11805);
const module_11806 = fn(_mod11806);
const module_11807 = fn(_mod11807);
const module_11808 = fn(_mod11808);
const module_11809 = fn(_mod11809);
const module_11810 = fn(_mod11810);
const module_11811 = fn(_mod11811);
const module_11812 = fn(_mod11812);
const chrono = new require("module_11703").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11703").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11703").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
