// Module ID: 11173
// Function ID: 11174
// Dependencies: [11027, 11034, 11036, 11060, 11174, 11176, 11177, 11178, 11179, 11180, 11181, 11182, 11067]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11173
import _mod11060 from "module_11060" /* 11060 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11067 */;
import _mod11174 from "module_11174" /* 11174 */;
import _mod11176 from "module_11176" /* 11176 */;
import _mod11177 from "module_11177" /* 11177 */;
import _mod11178 from "module_11178" /* 11178 */;
import _mod11179 from "module_11179" /* 11179 */;
import _mod11180 from "module_11180" /* 11180 */;
import _mod11181 from "module_11181" /* 11181 */;
import _mod11182 from "module_11182" /* 11182 */;
import { Chrono } from "module_11027" /* 11027 */;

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
  items = [new module_11060.default(flag2), , , , ];
  new module_11060.default(flag2);
  items[1] = new module_11174.default();
  new module_11174.default();
  items[2] = new module_11176.default();
  new module_11176.default();
  items[3] = new module_11179.default();
  new module_11179.default();
  items[4] = new module_11182.default();
  new module_11182.default();
  items1 = [new module_11177.default(), ];
  new module_11177.default();
  items1[1] = new module_11178.default();
  new module_11178.default();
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
  const _default = new module_11180.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11181.default();
  push2(_default1);
  return tmp;
}
const module_11060 = fn(_mod11060);
const module_11174 = fn(_mod11174);
const module_11176 = fn(_mod11176);
const module_11177 = fn(_mod11177);
const module_11178 = fn(_mod11178);
const module_11179 = fn(_mod11179);
const module_11180 = fn(_mod11180);
const module_11181 = fn(_mod11181);
const module_11182 = fn(_mod11182);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11180.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11181.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11027").Chrono(createConfiguration(true));
const Chrono_export = require("module_11027").Chrono;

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
