// Module ID: 11627
// Function ID: 11628
// Dependencies: [11544, 11551, 11553, 11577, 11628, 11630, 11631, 11632, 11633, 11634, 11635, 11584]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11627
import _mod11577 from "module_11577" /* 11577 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11584 */;
import _mod11628 from "module_11628" /* 11628 */;
import _mod11630 from "module_11630" /* 11630 */;
import _mod11631 from "module_11631" /* 11631 */;
import _mod11632 from "module_11632" /* 11632 */;
import _mod11633 from "module_11633" /* 11633 */;
import _mod11634 from "module_11634" /* 11634 */;
import _mod11635 from "module_11635" /* 11635 */;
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
  items = [new module_11577.default(flag2), , , ];
  new module_11577.default(flag2);
  items[1] = new module_11628.default();
  new module_11628.default();
  items[2] = new module_11630.default();
  new module_11630.default();
  items[3] = new module_11633.default();
  new module_11633.default();
  items1 = [new module_11631.default(), ];
  new module_11631.default();
  items1[1] = new module_11632.default();
  new module_11632.default();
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
  const push = parsers.push;
  const _default = new module_11634.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11635.default();
  push2(_default1);
  return tmp;
}
const module_11577 = fn(_mod11577);
const module_11628 = fn(_mod11628);
const module_11630 = fn(_mod11630);
const module_11631 = fn(_mod11631);
const module_11632 = fn(_mod11632);
const module_11633 = fn(_mod11633);
const module_11634 = fn(_mod11634);
const module_11635 = fn(_mod11635);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11634.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11635.default();
push2(_default1);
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
