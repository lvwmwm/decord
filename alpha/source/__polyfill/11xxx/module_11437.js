// Module ID: 11437
// Function ID: 11438
// Dependencies: [11390, 11397, 11399, 11423, 11435, 11438, 11439, 11441, 11442, 11443, 11444, 11445, 11446, 11447, 11448, 11430]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11437
import _mod11423 from "module_11423" /* 11423 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11430 */;
import _mod11435 from "module_11435" /* 11435 */;
import _mod11438 from "module_11438" /* 11438 */;
import _mod11439 from "module_11439" /* 11439 */;
import _mod11441 from "module_11441" /* 11441 */;
import _mod11442 from "module_11442" /* 11442 */;
import _mod11443 from "module_11443" /* 11443 */;
import _mod11444 from "module_11444" /* 11444 */;
import _mod11445 from "module_11445" /* 11445 */;
import _mod11446 from "module_11446" /* 11446 */;
import _mod11447 from "module_11447" /* 11447 */;
import _mod11448 from "module_11448" /* 11448 */;
import { Chrono } from "module_11390" /* 11390 */;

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
  items = [new module_11435.default(), , , , , , ];
  new module_11435.default();
  items[1] = new module_11423.default(flag2);
  new module_11423.default(flag2);
  items[2] = new module_11438.default();
  new module_11438.default();
  items[3] = new module_11441.default();
  new module_11441.default();
  items[4] = new module_11446.default();
  new module_11446.default();
  items[5] = new module_11439.default();
  new module_11439.default();
  items[6] = new module_11448.default();
  new module_11448.default();
  items1 = [new module_11442.default(), ];
  new module_11442.default();
  items1[1] = new module_11443.default();
  new module_11443.default();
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
  const _default = new module_11445.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11444.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11447.default();
  unshift3(_default2);
  return tmp;
}
const module_11423 = fn(_mod11423);
const module_11435 = fn(_mod11435);
const module_11438 = fn(_mod11438);
const module_11439 = fn(_mod11439);
const module_11441 = fn(_mod11441);
const module_11442 = fn(_mod11442);
const module_11443 = fn(_mod11443);
const module_11444 = fn(_mod11444);
const module_11445 = fn(_mod11445);
const module_11446 = fn(_mod11446);
const module_11447 = fn(_mod11447);
const module_11448 = fn(_mod11448);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11445.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11444.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11447.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11390").Chrono(createConfiguration(true));
const Chrono_export = require("module_11390").Chrono;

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
