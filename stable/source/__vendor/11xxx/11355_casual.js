// Module ID: 11355
// Function ID: 11356
// Name: casual
// Dependencies: [11356, 11358, 11359, 11360, 11361, 11362, 11363, 11364, 11365, 11366, 11367, 11368, 11369, 11370, 11371, 11217, 11372, 11373, 11184, 11224]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11355 (casual)
import _mod11184 from "module_11184" /* 11184 */;
import _mod11217 from "module_11217" /* 11217 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11224 */;
import _mod11356 from "module_11356" /* 11356 */;
import _mod11358 from "module_11358" /* 11358 */;
import _mod11359 from "module_11359" /* 11359 */;
import _mod11360 from "module_11360" /* 11360 */;
import _mod11361 from "module_11361" /* 11361 */;
import _mod11362 from "module_11362" /* 11362 */;
import _mod11363 from "module_11363" /* 11363 */;
import _mod11364 from "module_11364" /* 11364 */;
import _mod11365 from "module_11365" /* 11365 */;
import _mod11366 from "module_11366" /* 11366 */;
import _mod11367 from "module_11367" /* 11367 */;
import _mod11368 from "module_11368" /* 11368 */;
import _mod11369 from "module_11369" /* 11369 */;
import _mod11370 from "module_11370" /* 11370 */;
import _mod11371 from "module_11371" /* 11371 */;
import _mod11372 from "module_11372" /* 11372 */;
import _mod11373 from "module_11373" /* 11373 */;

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
  items = [new module_11217.default(flag2), , , , , , , , , ];
  new module_11217.default(flag2);
  items[1] = new module_11356.default();
  new module_11356.default();
  items[2] = new module_11358.default();
  new module_11358.default();
  items[3] = new module_11359.default();
  new module_11359.default();
  items[4] = new module_11370.default();
  new module_11370.default();
  items[5] = new module_11361.default();
  new module_11361.default();
  items[6] = new module_11362.default();
  new module_11362.default();
  items[7] = new module_11363.default(flag);
  new module_11363.default(flag);
  items[8] = new module_11364.default(flag);
  new module_11364.default(flag);
  items[9] = new module_11365.default(flag);
  new module_11365.default(flag);
  items1 = [new module_11373.default(), , ];
  new module_11373.default();
  items1[1] = new module_11367.default();
  new module_11367.default();
  items1[2] = new module_11366.default();
  new module_11366.default();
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
  const _default = new module_11368.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11369.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11360.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11371.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11372.default();
  unshift5(_default4);
  return tmp;
}
const module_11356 = fn(_mod11356);
const module_11358 = fn(_mod11358);
const module_11359 = fn(_mod11359);
const module_11360 = fn(_mod11360);
const module_11361 = fn(_mod11361);
const module_11362 = fn(_mod11362);
const module_11363 = fn(_mod11363);
const module_11364 = fn(_mod11364);
const module_11365 = fn(_mod11365);
const module_11366 = fn(_mod11366);
const module_11367 = fn(_mod11367);
const module_11368 = fn(_mod11368);
const module_11369 = fn(_mod11369);
const module_11370 = fn(_mod11370);
const module_11371 = fn(_mod11371);
const module_11217 = fn(_mod11217);
const module_11372 = fn(_mod11372);
const module_11373 = fn(_mod11373);
const Chrono = _mod11184.Chrono;
const configuration = createConfiguration(false, false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11368.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11369.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11360.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11371.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11372.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new _mod11184.Chrono(createConfiguration(true, false));
const chrono2 = new _mod11184.Chrono(createConfiguration(false, true));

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
