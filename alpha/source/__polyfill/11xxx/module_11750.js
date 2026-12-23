// Module ID: 11750
// Function ID: 11751
// Dependencies: [11703, 11710, 11712, 11736, 11748, 11751, 11752, 11754, 11755, 11756, 11757, 11758, 11759, 11760, 11761, 11743]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11750
import _mod11736 from "module_11736" /* 11736 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11743 */;
import _mod11748 from "module_11748" /* 11748 */;
import _mod11751 from "module_11751" /* 11751 */;
import _mod11752 from "module_11752" /* 11752 */;
import _mod11754 from "module_11754" /* 11754 */;
import _mod11755 from "module_11755" /* 11755 */;
import _mod11756 from "module_11756" /* 11756 */;
import _mod11757 from "module_11757" /* 11757 */;
import _mod11758 from "module_11758" /* 11758 */;
import _mod11759 from "module_11759" /* 11759 */;
import _mod11760 from "module_11760" /* 11760 */;
import _mod11761 from "module_11761" /* 11761 */;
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
  items = [new module_11748.default(), , , , , , ];
  new module_11748.default();
  items[1] = new module_11736.default(flag2);
  new module_11736.default(flag2);
  items[2] = new module_11751.default();
  new module_11751.default();
  items[3] = new module_11754.default();
  new module_11754.default();
  items[4] = new module_11759.default();
  new module_11759.default();
  items[5] = new module_11752.default();
  new module_11752.default();
  items[6] = new module_11761.default();
  new module_11761.default();
  items1 = [new module_11755.default(), ];
  new module_11755.default();
  items1[1] = new module_11756.default();
  new module_11756.default();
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
  const _default = new module_11758.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11757.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11760.default();
  unshift3(_default2);
  return tmp;
}
const module_11736 = fn(_mod11736);
const module_11748 = fn(_mod11748);
const module_11751 = fn(_mod11751);
const module_11752 = fn(_mod11752);
const module_11754 = fn(_mod11754);
const module_11755 = fn(_mod11755);
const module_11756 = fn(_mod11756);
const module_11757 = fn(_mod11757);
const module_11758 = fn(_mod11758);
const module_11759 = fn(_mod11759);
const module_11760 = fn(_mod11760);
const module_11761 = fn(_mod11761);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11758.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11757.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11760.default();
unshift3(_default2);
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
