// Module ID: 11074
// Function ID: 11075
// Dependencies: [11027, 11034, 11036, 11060, 11072, 11075, 11076, 11078, 11079, 11080, 11081, 11082, 11083, 11084, 11085, 11067]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11074
import _mod11060 from "module_11060" /* 11060 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11067 */;
import _mod11072 from "module_11072" /* 11072 */;
import _mod11075 from "module_11075" /* 11075 */;
import _mod11076 from "module_11076" /* 11076 */;
import _mod11078 from "module_11078" /* 11078 */;
import _mod11079 from "module_11079" /* 11079 */;
import _mod11080 from "module_11080" /* 11080 */;
import _mod11081 from "module_11081" /* 11081 */;
import _mod11082 from "module_11082" /* 11082 */;
import _mod11083 from "module_11083" /* 11083 */;
import _mod11084 from "module_11084" /* 11084 */;
import _mod11085 from "module_11085" /* 11085 */;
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
  items = [new module_11072.default(), , , , , , ];
  new module_11072.default();
  items[1] = new module_11060.default(flag2);
  new module_11060.default(flag2);
  items[2] = new module_11075.default();
  new module_11075.default();
  items[3] = new module_11078.default();
  new module_11078.default();
  items[4] = new module_11083.default();
  new module_11083.default();
  items[5] = new module_11076.default();
  new module_11076.default();
  items[6] = new module_11085.default();
  new module_11085.default();
  items1 = [new module_11079.default(), ];
  new module_11079.default();
  items1[1] = new module_11080.default();
  new module_11080.default();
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
  const _default = new module_11082.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11081.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11084.default();
  unshift3(_default2);
  return tmp;
}
const module_11060 = fn(_mod11060);
const module_11072 = fn(_mod11072);
const module_11075 = fn(_mod11075);
const module_11076 = fn(_mod11076);
const module_11078 = fn(_mod11078);
const module_11079 = fn(_mod11079);
const module_11080 = fn(_mod11080);
const module_11081 = fn(_mod11081);
const module_11082 = fn(_mod11082);
const module_11083 = fn(_mod11083);
const module_11084 = fn(_mod11084);
const module_11085 = fn(_mod11085);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11082.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11081.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11084.default();
unshift3(_default2);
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
