// Module ID: 11110
// Function ID: 11111
// Dependencies: [11027, 11034, 11036, 11060, 11111, 11113, 11114, 11115, 11116, 11117, 11118, 11067]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11110
import _mod11060 from "module_11060" /* 11060 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11067 */;
import _mod11111 from "module_11111" /* 11111 */;
import _mod11113 from "module_11113" /* 11113 */;
import _mod11114 from "module_11114" /* 11114 */;
import _mod11115 from "module_11115" /* 11115 */;
import _mod11116 from "module_11116" /* 11116 */;
import _mod11117 from "module_11117" /* 11117 */;
import _mod11118 from "module_11118" /* 11118 */;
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
  items = [new module_11060.default(flag2), , , ];
  new module_11060.default(flag2);
  items[1] = new module_11111.default();
  new module_11111.default();
  items[2] = new module_11113.default();
  new module_11113.default();
  items[3] = new module_11116.default();
  new module_11116.default();
  items1 = [new module_11114.default(), ];
  new module_11114.default();
  items1[1] = new module_11115.default();
  new module_11115.default();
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
  const _default = new module_11117.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11118.default();
  push2(_default1);
  return tmp;
}
const module_11060 = fn(_mod11060);
const module_11111 = fn(_mod11111);
const module_11113 = fn(_mod11113);
const module_11114 = fn(_mod11114);
const module_11115 = fn(_mod11115);
const module_11116 = fn(_mod11116);
const module_11117 = fn(_mod11117);
const module_11118 = fn(_mod11118);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11117.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11118.default();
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
