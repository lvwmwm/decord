// Module ID: 11849
// Function ID: 11850
// Dependencies: [11703, 11710, 11712, 11736, 11850, 11852, 11853, 11854, 11855, 11856, 11857, 11858, 11743]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11849
import _mod11736 from "module_11736" /* 11736 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11743 */;
import _mod11850 from "module_11850" /* 11850 */;
import _mod11852 from "module_11852" /* 11852 */;
import _mod11853 from "module_11853" /* 11853 */;
import _mod11854 from "module_11854" /* 11854 */;
import _mod11855 from "module_11855" /* 11855 */;
import _mod11856 from "module_11856" /* 11856 */;
import _mod11857 from "module_11857" /* 11857 */;
import _mod11858 from "module_11858" /* 11858 */;
import { Chrono } from "module_11703" /* 11703 */;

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
  items = [new module_11736.default(flag2), , , , ];
  new module_11736.default(flag2);
  items[1] = new module_11850.default();
  new module_11850.default();
  items[2] = new module_11852.default();
  new module_11852.default();
  items[3] = new module_11855.default();
  new module_11855.default();
  items[4] = new module_11858.default();
  new module_11858.default();
  items1 = [new module_11853.default(), ];
  new module_11853.default();
  items1[1] = new module_11854.default();
  new module_11854.default();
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
  const _default = new module_11856.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11857.default();
  push2(_default1);
  return tmp;
}
const module_11736 = fn(_mod11736);
const module_11850 = fn(_mod11850);
const module_11852 = fn(_mod11852);
const module_11853 = fn(_mod11853);
const module_11854 = fn(_mod11854);
const module_11855 = fn(_mod11855);
const module_11856 = fn(_mod11856);
const module_11857 = fn(_mod11857);
const module_11858 = fn(_mod11858);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11856.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11857.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11703").Chrono(createConfiguration(true));
const Chrono_export = require("module_11703").Chrono;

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
