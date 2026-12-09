// Module ID: 11382
// Function ID: 11383
// Name: casual
// Dependencies: [11383, 11385, 11386, 11387, 11388, 11389, 11390, 11391, 11392, 11393, 11394, 11395, 11396, 11397, 11398, 11244, 11399, 11400, 11211, 11251]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11382 (casual)
import _mod11211 from "module_11211" /* 11211 */;
import _mod11244 from "module_11244" /* 11244 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11251 */;
import _mod11383 from "module_11383" /* 11383 */;
import _mod11385 from "module_11385" /* 11385 */;
import _mod11386 from "module_11386" /* 11386 */;
import _mod11387 from "module_11387" /* 11387 */;
import _mod11388 from "module_11388" /* 11388 */;
import _mod11389 from "module_11389" /* 11389 */;
import _mod11390 from "module_11390" /* 11390 */;
import _mod11391 from "module_11391" /* 11391 */;
import _mod11392 from "module_11392" /* 11392 */;
import _mod11393 from "module_11393" /* 11393 */;
import _mod11394 from "module_11394" /* 11394 */;
import _mod11395 from "module_11395" /* 11395 */;
import _mod11396 from "module_11396" /* 11396 */;
import _mod11397 from "module_11397" /* 11397 */;
import _mod11398 from "module_11398" /* 11398 */;
import _mod11399 from "module_11399" /* 11399 */;
import _mod11400 from "module_11400" /* 11400 */;

function createConfiguration(flag, arg1) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = arg1;
  if (arg1 === undefined) {
    flag2 = false;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11244.default(flag2), , , , , , , , , ];
  new module_11244.default(flag2);
  items[1] = new module_11383.default();
  new module_11383.default();
  items[2] = new module_11385.default();
  new module_11385.default();
  items[3] = new module_11386.default();
  new module_11386.default();
  items[4] = new module_11397.default();
  new module_11397.default();
  items[5] = new module_11388.default();
  new module_11388.default();
  items[6] = new module_11389.default();
  new module_11389.default();
  items[7] = new module_11390.default(flag);
  new module_11390.default(flag);
  items[8] = new module_11391.default(flag);
  new module_11391.default(flag);
  items[9] = new module_11392.default(flag);
  new module_11392.default(flag);
  items1 = [new module_11400.default(), , ];
  new module_11400.default();
  items1[1] = new module_11394.default();
  new module_11394.default();
  items1[2] = new module_11393.default();
  new module_11393.default();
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
    flag = false;
  }
  const tmp = createConfiguration(false, flag);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11395.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11396.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11387.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11398.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11399.default();
  unshift5(_default4);
  return tmp;
}
const module_11383 = fn(_mod11383);
const module_11385 = fn(_mod11385);
const module_11386 = fn(_mod11386);
const module_11387 = fn(_mod11387);
const module_11388 = fn(_mod11388);
const module_11389 = fn(_mod11389);
const module_11390 = fn(_mod11390);
const module_11391 = fn(_mod11391);
const module_11392 = fn(_mod11392);
const module_11393 = fn(_mod11393);
const module_11394 = fn(_mod11394);
const module_11395 = fn(_mod11395);
const module_11396 = fn(_mod11396);
const module_11397 = fn(_mod11397);
const module_11398 = fn(_mod11398);
const module_11244 = fn(_mod11244);
const module_11399 = fn(_mod11399);
const module_11400 = fn(_mod11400);
const Chrono = _mod11211.Chrono;
const configuration = createConfiguration(false, false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11395.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11396.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11387.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11398.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11399.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new _mod11211.Chrono(createConfiguration(true, false));
const chrono2 = new _mod11211.Chrono(createConfiguration(false, true));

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
export const casual = chrono;
export const strict = chrono1;
export const GB = chrono2;
