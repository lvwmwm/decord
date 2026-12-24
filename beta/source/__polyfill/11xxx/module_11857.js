// Module ID: 11857
// Function ID: 11858
// Dependencies: [11858, 11860, 11862, 11863, 11864, 11865, 11866, 11867, 11868, 11869, 11870, 11701, 11708, 11710, 11734, 11871, 11746, 11741]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11857
import _mod11734 from "module_11734" /* 11734 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11741 */;
import _mod11746 from "module_11746" /* 11746 */;
import _mod11858 from "module_11858" /* 11858 */;
import _mod11860 from "module_11860" /* 11860 */;
import _mod11862 from "module_11862" /* 11862 */;
import _mod11863 from "module_11863" /* 11863 */;
import _mod11864 from "module_11864" /* 11864 */;
import _mod11865 from "module_11865" /* 11865 */;
import _mod11866 from "module_11866" /* 11866 */;
import _mod11867 from "module_11867" /* 11867 */;
import _mod11868 from "module_11868" /* 11868 */;
import _mod11869 from "module_11869" /* 11869 */;
import _mod11870 from "module_11870" /* 11870 */;
import _mod11871 from "module_11871" /* 11871 */;
import { Chrono } from "module_11701" /* 11701 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11746.default(), , , , , , ];
  new module_11746.default();
  items[1] = new module_11734.default(true);
  new module_11734.default(true);
  items[2] = new module_11858.default();
  new module_11858.default();
  items[3] = new module_11860.default();
  new module_11860.default();
  items[4] = new module_11869.default();
  new module_11869.default();
  items[5] = new module_11863.default(flag);
  new module_11863.default(flag);
  items[6] = new module_11864.default();
  new module_11864.default();
  items1 = [new module_11866.default(), ];
  new module_11866.default();
  items1[1] = new module_11865.default();
  new module_11865.default();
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
  const tmp = createConfiguration(false);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11867.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11868.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11862.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11870.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11871.default();
  unshift5(_default4);
  return tmp;
}
const module_11858 = fn(_mod11858);
const module_11860 = fn(_mod11860);
const module_11862 = fn(_mod11862);
const module_11863 = fn(_mod11863);
const module_11864 = fn(_mod11864);
const module_11865 = fn(_mod11865);
const module_11866 = fn(_mod11866);
const module_11867 = fn(_mod11867);
const module_11868 = fn(_mod11868);
const module_11869 = fn(_mod11869);
const module_11870 = fn(_mod11870);
const module_11734 = fn(_mod11734);
const module_11871 = fn(_mod11871);
const module_11746 = fn(_mod11746);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11867.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11868.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11862.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11870.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11871.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11701").Chrono(createConfiguration(true));
const Chrono_export = require("module_11701").Chrono;

export { createCasualConfiguration };
export { createConfiguration };
export function parse(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parse(arg0, arg1, arg2);
}
export function parseDate(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parseDate(arg0, arg1, arg2);
}
export { Chrono_export as Chrono };
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
