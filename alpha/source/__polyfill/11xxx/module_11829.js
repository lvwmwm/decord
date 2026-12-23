// Module ID: 11829
// Function ID: 11830
// Dependencies: [11745, 11703, 11710, 11712, 11820, 11821, 11823, 11824, 11825, 11826, 11827, 11828, 11743]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11829
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11743 */;
import _mod11745 from "module_11745" /* 11745 */;
import _mod11820 from "module_11820" /* 11820 */;
import _mod11821 from "module_11821" /* 11821 */;
import _mod11823 from "module_11823" /* 11823 */;
import _mod11824 from "module_11824" /* 11824 */;
import _mod11825 from "module_11825" /* 11825 */;
import _mod11826 from "module_11826" /* 11826 */;
import _mod11827 from "module_11827" /* 11827 */;
import _mod11828 from "module_11828" /* 11828 */;
import { Chrono } from "module_11703" /* 11703 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11821.default(), , , , ];
  new module_11821.default();
  items[1] = new module_11824.default();
  new module_11824.default();
  items[2] = new module_11826.default();
  new module_11826.default();
  items[3] = new module_11825.default();
  new module_11825.default();
  items[4] = new module_11823.default();
  new module_11823.default();
  items1 = [new module_11827.default(), ];
  new module_11827.default();
  items1[1] = new module_11828.default();
  new module_11828.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11745.default));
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
  const _default = new module_11820.default();
  unshift(_default);
  return tmp;
}
const module_11745 = fn(_mod11745);
const module_11820 = fn(_mod11820);
const module_11821 = fn(_mod11821);
const module_11823 = fn(_mod11823);
const module_11824 = fn(_mod11824);
const module_11825 = fn(_mod11825);
const module_11826 = fn(_mod11826);
const module_11827 = fn(_mod11827);
const module_11828 = fn(_mod11828);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11820.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11820.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11703").Chrono(createConfiguration());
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
export const hant = chrono;
export const casual = chrono2;
export const strict = chrono1;
