// Module ID: 11855
// Function ID: 11856
// Dependencies: [11856, 11858, 11860, 11861, 11862, 11863, 11864, 11865, 11866, 11867, 11868, 11724, 11731, 11733, 11757, 11869, 11764]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11855
import _mod11757 from "module_11757" /* 11757 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11764 */;
import _mod11856 from "module_11856" /* 11856 */;
import _mod11858 from "module_11858" /* 11858 */;
import _mod11860 from "module_11860" /* 11860 */;
import _mod11861 from "module_11861" /* 11861 */;
import _mod11862 from "module_11862" /* 11862 */;
import _mod11863 from "module_11863" /* 11863 */;
import _mod11864 from "module_11864" /* 11864 */;
import _mod11865 from "module_11865" /* 11865 */;
import _mod11866 from "module_11866" /* 11866 */;
import _mod11867 from "module_11867" /* 11867 */;
import _mod11868 from "module_11868" /* 11868 */;
import _mod11869 from "module_11869" /* 11869 */;
import { Chrono } from "module_11724" /* 11724 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11757.default(true), , , , , ];
  new module_11757.default(true);
  items[1] = new module_11856.default();
  new module_11856.default();
  items[2] = new module_11858.default();
  new module_11858.default();
  items[3] = new module_11867.default();
  new module_11867.default();
  items[4] = new module_11861.default(flag);
  new module_11861.default(flag);
  items[5] = new module_11862.default();
  new module_11862.default();
  items1 = [new module_11864.default(), ];
  new module_11864.default();
  items1[1] = new module_11863.default();
  new module_11863.default();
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
  const _default = new module_11865.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11866.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11860.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11868.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11869.default();
  unshift5(_default4);
  return tmp;
}
const module_11856 = fn(_mod11856);
const module_11858 = fn(_mod11858);
const module_11860 = fn(_mod11860);
const module_11861 = fn(_mod11861);
const module_11862 = fn(_mod11862);
const module_11863 = fn(_mod11863);
const module_11864 = fn(_mod11864);
const module_11865 = fn(_mod11865);
const module_11866 = fn(_mod11866);
const module_11867 = fn(_mod11867);
const module_11868 = fn(_mod11868);
const module_11757 = fn(_mod11757);
const module_11869 = fn(_mod11869);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11865.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11866.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11860.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11868.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11869.default();
unshift5(_default4);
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
