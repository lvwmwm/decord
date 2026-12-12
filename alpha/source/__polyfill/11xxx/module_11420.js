// Module ID: 11420
// Function ID: 11421
// Dependencies: [11274, 11281, 11283, 11307, 11421, 11423, 11424, 11425, 11426, 11427, 11428, 11429, 11314]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11420
import _mod11307 from "module_11307" /* 11307 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11314 */;
import _mod11421 from "module_11421" /* 11421 */;
import _mod11423 from "module_11423" /* 11423 */;
import _mod11424 from "module_11424" /* 11424 */;
import _mod11425 from "module_11425" /* 11425 */;
import _mod11426 from "module_11426" /* 11426 */;
import _mod11427 from "module_11427" /* 11427 */;
import _mod11428 from "module_11428" /* 11428 */;
import _mod11429 from "module_11429" /* 11429 */;
import { Chrono } from "module_11274" /* 11274 */;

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
  items = [new module_11307.default(flag2), , , , ];
  new module_11307.default(flag2);
  items[1] = new module_11421.default();
  new module_11421.default();
  items[2] = new module_11423.default();
  new module_11423.default();
  items[3] = new module_11426.default();
  new module_11426.default();
  items[4] = new module_11429.default();
  new module_11429.default();
  items1 = [new module_11424.default(), ];
  new module_11424.default();
  items1[1] = new module_11425.default();
  new module_11425.default();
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
  const _default = new module_11427.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11428.default();
  push2(_default1);
  return tmp;
}
const module_11307 = fn(_mod11307);
const module_11421 = fn(_mod11421);
const module_11423 = fn(_mod11423);
const module_11424 = fn(_mod11424);
const module_11425 = fn(_mod11425);
const module_11426 = fn(_mod11426);
const module_11427 = fn(_mod11427);
const module_11428 = fn(_mod11428);
const module_11429 = fn(_mod11429);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11427.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11428.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11274").Chrono(createConfiguration(true));
const Chrono_export = require("module_11274").Chrono;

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
