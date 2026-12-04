// Module ID: 11186
// Function ID: 11187
// Dependencies: [11094, 11101, 11103, 11187, 11188, 11189, 11190, 11127, 11191, 11193, 11194, 11195, 11196, 11197, 11198, 11199, 11200, 11201, 11202, 11203, 11134]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11186
import _mod11127 from "module_11127" /* 11127 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11134 */;
import _mod11187 from "module_11187" /* 11187 */;
import _mod11188 from "module_11188" /* 11188 */;
import _mod11189 from "module_11189" /* 11189 */;
import _mod11190 from "module_11190" /* 11190 */;
import _mod11191 from "module_11191" /* 11191 */;
import _mod11193 from "module_11193" /* 11193 */;
import _mod11194 from "module_11194" /* 11194 */;
import _mod11195 from "module_11195" /* 11195 */;
import _mod11196 from "module_11196" /* 11196 */;
import _mod11197 from "module_11197" /* 11197 */;
import _mod11198 from "module_11198" /* 11198 */;
import _mod11199 from "module_11199" /* 11199 */;
import _mod11200 from "module_11200" /* 11200 */;
import _mod11201 from "module_11201" /* 11201 */;
import _mod11202 from "module_11202" /* 11202 */;
import _mod11203 from "module_11203" /* 11203 */;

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
  items = [new module_11127.default(flag2), , , , , , , , , ];
  new module_11127.default(flag2);
  items[1] = new module_11191.default();
  new module_11191.default();
  items[2] = new module_11194.default();
  new module_11194.default();
  items[3] = new module_11195.default();
  new module_11195.default();
  items[4] = new module_11193.default();
  new module_11193.default();
  items[5] = new module_11198.default();
  new module_11198.default();
  items[6] = new module_11196.default();
  new module_11196.default();
  items[7] = new module_11197.default(flag);
  new module_11197.default(flag);
  items[8] = new module_11202.default(flag);
  new module_11202.default(flag);
  items[9] = new module_11203.default(flag);
  new module_11203.default(flag);
  items1 = [new module_11188.default(), ];
  new module_11188.default();
  items1[1] = new module_11187.default();
  new module_11187.default();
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
  const _default = new module_11189.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11190.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11199.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11195.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11201.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_11200.default();
  unshift6(_default5);
  return tmp;
}
const module_11187 = fn(_mod11187);
const module_11188 = fn(_mod11188);
const module_11189 = fn(_mod11189);
const module_11190 = fn(_mod11190);
const module_11127 = fn(_mod11127);
const module_11191 = fn(_mod11191);
const module_11193 = fn(_mod11193);
const module_11194 = fn(_mod11194);
const module_11195 = fn(_mod11195);
const module_11196 = fn(_mod11196);
const module_11197 = fn(_mod11197);
const module_11198 = fn(_mod11198);
const module_11199 = fn(_mod11199);
const module_11200 = fn(_mod11200);
const module_11201 = fn(_mod11201);
const module_11202 = fn(_mod11202);
const module_11203 = fn(_mod11203);
const chrono = new require("module_11094").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11094").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11094").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
