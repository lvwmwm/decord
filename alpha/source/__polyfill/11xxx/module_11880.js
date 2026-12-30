// Module ID: 11880
// Function ID: 11881
// Dependencies: [11881, 11883, 11885, 11886, 11887, 11888, 11889, 11890, 11891, 11892, 11893, 11724, 11731, 11733, 11757, 11894, 11769, 11764]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11880
import _mod11757 from "module_11757" /* 11757 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11764 */;
import _mod11769 from "module_11769" /* 11769 */;
import _mod11881 from "module_11881" /* 11881 */;
import _mod11883 from "module_11883" /* 11883 */;
import _mod11885 from "module_11885" /* 11885 */;
import _mod11886 from "module_11886" /* 11886 */;
import _mod11887 from "module_11887" /* 11887 */;
import _mod11888 from "module_11888" /* 11888 */;
import _mod11889 from "module_11889" /* 11889 */;
import _mod11890 from "module_11890" /* 11890 */;
import _mod11891 from "module_11891" /* 11891 */;
import _mod11892 from "module_11892" /* 11892 */;
import _mod11893 from "module_11893" /* 11893 */;
import _mod11894 from "module_11894" /* 11894 */;
import { Chrono } from "module_11724" /* 11724 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11769.default(), , , , , , ];
  new module_11769.default();
  items[1] = new module_11757.default(true);
  new module_11757.default(true);
  items[2] = new module_11881.default();
  new module_11881.default();
  items[3] = new module_11883.default();
  new module_11883.default();
  items[4] = new module_11892.default();
  new module_11892.default();
  items[5] = new module_11886.default(flag);
  new module_11886.default(flag);
  items[6] = new module_11887.default();
  new module_11887.default();
  items1 = [new module_11889.default(), ];
  new module_11889.default();
  items1[1] = new module_11888.default();
  new module_11888.default();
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
  const tmp = createConfiguration(false);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11890.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11891.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11885.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11893.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11894.default();
  unshift5(_default4);
  return tmp;
}
const module_11881 = fn(_mod11881);
const module_11883 = fn(_mod11883);
const module_11885 = fn(_mod11885);
const module_11886 = fn(_mod11886);
const module_11887 = fn(_mod11887);
const module_11888 = fn(_mod11888);
const module_11889 = fn(_mod11889);
const module_11890 = fn(_mod11890);
const module_11891 = fn(_mod11891);
const module_11892 = fn(_mod11892);
const module_11893 = fn(_mod11893);
const module_11757 = fn(_mod11757);
const module_11894 = fn(_mod11894);
const module_11769 = fn(_mod11769);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11890.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11891.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11885.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11893.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11894.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11724").Chrono(createConfiguration(true));
const Chrono_export = require("module_11724").Chrono;

export { createCasualConfiguration };
export { createConfiguration };
export function parse(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parse(arg0, arg1, arg2);
}
export function parseDate(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parseDate(arg0, arg1, arg2);
}
export { Chrono_export as Chrono };
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
