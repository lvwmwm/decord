// Module ID: 11636
// Function ID: 11637
// Dependencies: [11544, 11551, 11553, 11637, 11638, 11639, 11640, 11577, 11641, 11643, 11644, 11645, 11646, 11647, 11648, 11649, 11650, 11651, 11652, 11653, 11584]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11636
import _mod11577 from "module_11577" /* 11577 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11584 */;
import _mod11637 from "module_11637" /* 11637 */;
import _mod11638 from "module_11638" /* 11638 */;
import _mod11639 from "module_11639" /* 11639 */;
import _mod11640 from "module_11640" /* 11640 */;
import _mod11641 from "module_11641" /* 11641 */;
import _mod11643 from "module_11643" /* 11643 */;
import _mod11644 from "module_11644" /* 11644 */;
import _mod11645 from "module_11645" /* 11645 */;
import _mod11646 from "module_11646" /* 11646 */;
import _mod11647 from "module_11647" /* 11647 */;
import _mod11648 from "module_11648" /* 11648 */;
import _mod11649 from "module_11649" /* 11649 */;
import _mod11650 from "module_11650" /* 11650 */;
import _mod11651 from "module_11651" /* 11651 */;
import _mod11652 from "module_11652" /* 11652 */;
import _mod11653 from "module_11653" /* 11653 */;

const require = globalThis.__r;

function createConfiguration(flag) {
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
  items = [new module_11577.default(flag2), , , , , , , , , ];
  new module_11577.default(flag2);
  items[1] = new module_11641.default();
  new module_11641.default();
  items[2] = new module_11644.default();
  new module_11644.default();
  items[3] = new module_11645.default();
  new module_11645.default();
  items[4] = new module_11643.default();
  new module_11643.default();
  items[5] = new module_11648.default();
  new module_11648.default();
  items[6] = new module_11646.default();
  new module_11646.default();
  items[7] = new module_11647.default(flag);
  new module_11647.default(flag);
  items[8] = new module_11652.default(flag);
  new module_11652.default(flag);
  items[9] = new module_11653.default(flag);
  new module_11653.default(flag);
  items1 = [new module_11638.default(), ];
  new module_11638.default();
  items1[1] = new module_11637.default();
  new module_11637.default();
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
  const _default = new module_11639.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11640.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11649.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11645.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11651.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_11650.default();
  unshift6(_default5);
  return tmp;
}
const module_11637 = fn(_mod11637);
const module_11638 = fn(_mod11638);
const module_11639 = fn(_mod11639);
const module_11640 = fn(_mod11640);
const module_11577 = fn(_mod11577);
const module_11641 = fn(_mod11641);
const module_11643 = fn(_mod11643);
const module_11644 = fn(_mod11644);
const module_11645 = fn(_mod11645);
const module_11646 = fn(_mod11646);
const module_11647 = fn(_mod11647);
const module_11648 = fn(_mod11648);
const module_11649 = fn(_mod11649);
const module_11650 = fn(_mod11650);
const module_11651 = fn(_mod11651);
const module_11652 = fn(_mod11652);
const module_11653 = fn(_mod11653);
const chrono = new require("module_11544").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11544").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11544").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
