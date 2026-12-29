// Module ID: 11765
// Function ID: 11766
// Dependencies: [11706, 11713, 11715, 11766, 11767, 11739, 11768, 11769, 11770, 11771, 11773, 11774, 11775, 11776, 11777, 11746]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11765
import _mod11739 from "module_11739" /* 11739 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11746 */;
import _mod11766 from "module_11766" /* 11766 */;
import _mod11767 from "module_11767" /* 11767 */;
import _mod11768 from "module_11768" /* 11768 */;
import _mod11769 from "module_11769" /* 11769 */;
import _mod11770 from "module_11770" /* 11770 */;
import _mod11771 from "module_11771" /* 11771 */;
import _mod11773 from "module_11773" /* 11773 */;
import _mod11774 from "module_11774" /* 11774 */;
import _mod11775 from "module_11775" /* 11775 */;
import _mod11776 from "module_11776" /* 11776 */;
import _mod11777 from "module_11777" /* 11777 */;
import { Chrono } from "module_11706" /* 11706 */;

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
  items = [new module_11739.default(flag2), , , , , , ];
  new module_11739.default(flag2);
  items[1] = new module_11774.default();
  new module_11774.default();
  items[2] = new module_11768.default();
  new module_11768.default();
  items[3] = new module_11773.default();
  new module_11773.default();
  items[4] = new module_11775.default();
  new module_11775.default();
  items[5] = new module_11776.default();
  new module_11776.default();
  items[6] = new module_11771.default();
  new module_11771.default();
  items1 = [new module_11769.default(), ];
  new module_11769.default();
  items1[1] = new module_11770.default();
  new module_11770.default();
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
  const _default = new module_11766.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11767.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11777.default();
  unshift3(_default2);
  return tmp;
}
const module_11766 = fn(_mod11766);
const module_11767 = fn(_mod11767);
const module_11739 = fn(_mod11739);
const module_11768 = fn(_mod11768);
const module_11769 = fn(_mod11769);
const module_11770 = fn(_mod11770);
const module_11771 = fn(_mod11771);
const module_11773 = fn(_mod11773);
const module_11774 = fn(_mod11774);
const module_11775 = fn(_mod11775);
const module_11776 = fn(_mod11776);
const module_11777 = fn(_mod11777);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11766.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11767.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11777.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11706").Chrono(createConfiguration(true));
const Chrono_export = require("module_11706").Chrono;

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
