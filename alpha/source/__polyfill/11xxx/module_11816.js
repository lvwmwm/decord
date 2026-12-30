// Module ID: 11816
// Function ID: 11817
// Dependencies: [11724, 11731, 11733, 11817, 11818, 11819, 11820, 11757, 11821, 11823, 11824, 11825, 11826, 11827, 11828, 11829, 11830, 11831, 11832, 11833, 11764]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11816
import _mod11757 from "module_11757" /* 11757 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11764 */;
import _mod11817 from "module_11817" /* 11817 */;
import _mod11818 from "module_11818" /* 11818 */;
import _mod11819 from "module_11819" /* 11819 */;
import _mod11820 from "module_11820" /* 11820 */;
import _mod11821 from "module_11821" /* 11821 */;
import _mod11823 from "module_11823" /* 11823 */;
import _mod11824 from "module_11824" /* 11824 */;
import _mod11825 from "module_11825" /* 11825 */;
import _mod11826 from "module_11826" /* 11826 */;
import _mod11827 from "module_11827" /* 11827 */;
import _mod11828 from "module_11828" /* 11828 */;
import _mod11829 from "module_11829" /* 11829 */;
import _mod11830 from "module_11830" /* 11830 */;
import _mod11831 from "module_11831" /* 11831 */;
import _mod11832 from "module_11832" /* 11832 */;
import _mod11833 from "module_11833" /* 11833 */;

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
  items = [new module_11757.default(flag2), , , , , , , , , ];
  new module_11757.default(flag2);
  items[1] = new module_11821.default();
  new module_11821.default();
  items[2] = new module_11824.default();
  new module_11824.default();
  items[3] = new module_11825.default();
  new module_11825.default();
  items[4] = new module_11823.default();
  new module_11823.default();
  items[5] = new module_11828.default();
  new module_11828.default();
  items[6] = new module_11826.default();
  new module_11826.default();
  items[7] = new module_11827.default(flag);
  new module_11827.default(flag);
  items[8] = new module_11832.default(flag);
  new module_11832.default(flag);
  items[9] = new module_11833.default(flag);
  new module_11833.default(flag);
  items1 = [new module_11818.default(), ];
  new module_11818.default();
  items1[1] = new module_11817.default();
  new module_11817.default();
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
  const _default = new module_11819.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11820.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11829.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11825.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11831.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_11830.default();
  unshift6(_default5);
  return tmp;
}
const module_11817 = fn(_mod11817);
const module_11818 = fn(_mod11818);
const module_11819 = fn(_mod11819);
const module_11820 = fn(_mod11820);
const module_11757 = fn(_mod11757);
const module_11821 = fn(_mod11821);
const module_11823 = fn(_mod11823);
const module_11824 = fn(_mod11824);
const module_11825 = fn(_mod11825);
const module_11826 = fn(_mod11826);
const module_11827 = fn(_mod11827);
const module_11828 = fn(_mod11828);
const module_11829 = fn(_mod11829);
const module_11830 = fn(_mod11830);
const module_11831 = fn(_mod11831);
const module_11832 = fn(_mod11832);
const module_11833 = fn(_mod11833);
const chrono = new require("module_11724").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11724").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11724").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
