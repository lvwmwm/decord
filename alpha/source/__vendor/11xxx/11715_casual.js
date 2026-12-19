// Module ID: 11715
// Function ID: 11716
// Name: casual
// Dependencies: [11716, 11718, 11719, 11720, 11721, 11722, 11723, 11724, 11725, 11726, 11727, 11728, 11729, 11730, 11731, 11577, 11732, 11733, 11544, 11584]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11715 (casual)
import _mod11544 from "module_11544" /* 11544 */;
import _mod11577 from "module_11577" /* 11577 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11584 */;
import _mod11716 from "module_11716" /* 11716 */;
import _mod11718 from "module_11718" /* 11718 */;
import _mod11719 from "module_11719" /* 11719 */;
import _mod11720 from "module_11720" /* 11720 */;
import _mod11721 from "module_11721" /* 11721 */;
import _mod11722 from "module_11722" /* 11722 */;
import _mod11723 from "module_11723" /* 11723 */;
import _mod11724 from "module_11724" /* 11724 */;
import _mod11725 from "module_11725" /* 11725 */;
import _mod11726 from "module_11726" /* 11726 */;
import _mod11727 from "module_11727" /* 11727 */;
import _mod11728 from "module_11728" /* 11728 */;
import _mod11729 from "module_11729" /* 11729 */;
import _mod11730 from "module_11730" /* 11730 */;
import _mod11731 from "module_11731" /* 11731 */;
import _mod11732 from "module_11732" /* 11732 */;
import _mod11733 from "module_11733" /* 11733 */;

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
  items = [new module_11577.default(flag2), , , , , , , , , ];
  new module_11577.default(flag2);
  items[1] = new module_11716.default();
  new module_11716.default();
  items[2] = new module_11718.default();
  new module_11718.default();
  items[3] = new module_11719.default();
  new module_11719.default();
  items[4] = new module_11730.default();
  new module_11730.default();
  items[5] = new module_11721.default();
  new module_11721.default();
  items[6] = new module_11722.default();
  new module_11722.default();
  items[7] = new module_11723.default(flag);
  new module_11723.default(flag);
  items[8] = new module_11724.default(flag);
  new module_11724.default(flag);
  items[9] = new module_11725.default(flag);
  new module_11725.default(flag);
  items1 = [new module_11733.default(), , ];
  new module_11733.default();
  items1[1] = new module_11727.default();
  new module_11727.default();
  items1[2] = new module_11726.default();
  new module_11726.default();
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
  const _default = new module_11728.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11729.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11720.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11731.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11732.default();
  unshift5(_default4);
  return tmp;
}
const module_11716 = fn(_mod11716);
const module_11718 = fn(_mod11718);
const module_11719 = fn(_mod11719);
const module_11720 = fn(_mod11720);
const module_11721 = fn(_mod11721);
const module_11722 = fn(_mod11722);
const module_11723 = fn(_mod11723);
const module_11724 = fn(_mod11724);
const module_11725 = fn(_mod11725);
const module_11726 = fn(_mod11726);
const module_11727 = fn(_mod11727);
const module_11728 = fn(_mod11728);
const module_11729 = fn(_mod11729);
const module_11730 = fn(_mod11730);
const module_11731 = fn(_mod11731);
const module_11577 = fn(_mod11577);
const module_11732 = fn(_mod11732);
const module_11733 = fn(_mod11733);
const Chrono = _mod11544.Chrono;
const configuration = createConfiguration(false, false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11728.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11729.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11720.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11731.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11732.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new _mod11544.Chrono(createConfiguration(true, false));
const chrono2 = new _mod11544.Chrono(createConfiguration(false, true));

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
