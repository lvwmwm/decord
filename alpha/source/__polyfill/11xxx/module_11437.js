// Module ID: 11437
// Function ID: 11438
// Dependencies: [11438, 11440, 11442, 11443, 11444, 11445, 11446, 11447, 11448, 11449, 11450, 11281, 11288, 11290, 11314, 11451, 11326, 11321]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11437
import _mod11314 from "module_11314" /* 11314 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11321 */;
import _mod11326 from "module_11326" /* 11326 */;
import _mod11438 from "module_11438" /* 11438 */;
import _mod11440 from "module_11440" /* 11440 */;
import _mod11442 from "module_11442" /* 11442 */;
import _mod11443 from "module_11443" /* 11443 */;
import _mod11444 from "module_11444" /* 11444 */;
import _mod11445 from "module_11445" /* 11445 */;
import _mod11446 from "module_11446" /* 11446 */;
import _mod11447 from "module_11447" /* 11447 */;
import _mod11448 from "module_11448" /* 11448 */;
import _mod11449 from "module_11449" /* 11449 */;
import _mod11450 from "module_11450" /* 11450 */;
import _mod11451 from "module_11451" /* 11451 */;
import { Chrono } from "module_11281" /* 11281 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11326.default(), , , , , , ];
  new module_11326.default();
  items[1] = new module_11314.default(true);
  new module_11314.default(true);
  items[2] = new module_11438.default();
  new module_11438.default();
  items[3] = new module_11440.default();
  new module_11440.default();
  items[4] = new module_11449.default();
  new module_11449.default();
  items[5] = new module_11443.default(flag);
  new module_11443.default(flag);
  items[6] = new module_11444.default();
  new module_11444.default();
  items1 = [new module_11446.default(), ];
  new module_11446.default();
  items1[1] = new module_11445.default();
  new module_11445.default();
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
  const _default = new module_11447.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11448.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11442.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11450.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11451.default();
  unshift5(_default4);
  return tmp;
}
const module_11438 = fn(_mod11438);
const module_11440 = fn(_mod11440);
const module_11442 = fn(_mod11442);
const module_11443 = fn(_mod11443);
const module_11444 = fn(_mod11444);
const module_11445 = fn(_mod11445);
const module_11446 = fn(_mod11446);
const module_11447 = fn(_mod11447);
const module_11448 = fn(_mod11448);
const module_11449 = fn(_mod11449);
const module_11450 = fn(_mod11450);
const module_11314 = fn(_mod11314);
const module_11451 = fn(_mod11451);
const module_11326 = fn(_mod11326);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11447.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11448.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11442.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11450.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11451.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11281").Chrono(createConfiguration(true));
const Chrono_export = require("module_11281").Chrono;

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
