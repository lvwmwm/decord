// Module ID: 11714
// Function ID: 11715
// Dependencies: [11629, 11587, 11594, 11596, 11715, 11698, 11700, 11701, 11702, 11703, 11716, 11717, 11627]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11714
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11627 */;
import _mod11629 from "module_11629" /* 11629 */;
import _mod11698 from "module_11698" /* 11698 */;
import _mod11700 from "module_11700" /* 11700 */;
import _mod11701 from "module_11701" /* 11701 */;
import _mod11702 from "module_11702" /* 11702 */;
import _mod11703 from "module_11703" /* 11703 */;
import _mod11715 from "module_11715" /* 11715 */;
import _mod11716 from "module_11716" /* 11716 */;
import _mod11717 from "module_11717" /* 11717 */;
import { Chrono } from "module_11587" /* 11587 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11698.default(), , , , ];
  new module_11698.default();
  items[1] = new module_11701.default();
  new module_11701.default();
  items[2] = new module_11703.default();
  new module_11703.default();
  items[3] = new module_11702.default();
  new module_11702.default();
  items[4] = new module_11700.default();
  new module_11700.default();
  items1 = [new module_11716.default(), ];
  new module_11716.default();
  items1[1] = new module_11717.default();
  new module_11717.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11629.default));
  return result;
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
  const tmp = createConfiguration();
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11715.default();
  unshift(_default);
  return tmp;
}
const module_11629 = fn(_mod11629);
const module_11715 = fn(_mod11715);
const module_11698 = fn(_mod11698);
const module_11700 = fn(_mod11700);
const module_11701 = fn(_mod11701);
const module_11702 = fn(_mod11702);
const module_11703 = fn(_mod11703);
const module_11716 = fn(_mod11716);
const module_11717 = fn(_mod11717);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11715.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11715.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11587").Chrono(createConfiguration());
const Chrono_export = require("module_11587").Chrono;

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
export const hans = chrono;
export const casual = chrono2;
export const strict = chrono1;
