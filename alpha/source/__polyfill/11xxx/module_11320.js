// Module ID: 11320
// Function ID: 11321
// Dependencies: [11261, 11268, 11270, 11321, 11322, 11294, 11323, 11324, 11325, 11326, 11328, 11329, 11330, 11331, 11332, 11301]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11320
import _mod11294 from "module_11294" /* 11294 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11301 */;
import _mod11321 from "module_11321" /* 11321 */;
import _mod11322 from "module_11322" /* 11322 */;
import _mod11323 from "module_11323" /* 11323 */;
import _mod11324 from "module_11324" /* 11324 */;
import _mod11325 from "module_11325" /* 11325 */;
import _mod11326 from "module_11326" /* 11326 */;
import _mod11328 from "module_11328" /* 11328 */;
import _mod11329 from "module_11329" /* 11329 */;
import _mod11330 from "module_11330" /* 11330 */;
import _mod11331 from "module_11331" /* 11331 */;
import _mod11332 from "module_11332" /* 11332 */;
import { Chrono } from "module_11261" /* 11261 */;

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
  items = [new module_11294.default(flag2), , , , , , ];
  new module_11294.default(flag2);
  items[1] = new module_11329.default();
  new module_11329.default();
  items[2] = new module_11323.default();
  new module_11323.default();
  items[3] = new module_11328.default();
  new module_11328.default();
  items[4] = new module_11330.default();
  new module_11330.default();
  items[5] = new module_11331.default();
  new module_11331.default();
  items[6] = new module_11326.default();
  new module_11326.default();
  items1 = [new module_11324.default(), ];
  new module_11324.default();
  items1[1] = new module_11325.default();
  new module_11325.default();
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
  const _default = new module_11321.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11322.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11332.default();
  unshift3(_default2);
  return tmp;
}
const module_11321 = fn(_mod11321);
const module_11322 = fn(_mod11322);
const module_11294 = fn(_mod11294);
const module_11323 = fn(_mod11323);
const module_11324 = fn(_mod11324);
const module_11325 = fn(_mod11325);
const module_11326 = fn(_mod11326);
const module_11328 = fn(_mod11328);
const module_11329 = fn(_mod11329);
const module_11330 = fn(_mod11330);
const module_11331 = fn(_mod11331);
const module_11332 = fn(_mod11332);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11321.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11322.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11332.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11261").Chrono(createConfiguration(true));
const Chrono_export = require("module_11261").Chrono;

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
