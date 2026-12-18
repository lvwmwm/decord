// Module ID: 11561
// Function ID: 11562
// Name: casual
// Dependencies: [11562, 11564, 11565, 11566, 11567, 11568, 11569, 11570, 11571, 11572, 11573, 11574, 11575, 11576, 11577, 11423, 11578, 11579, 11390, 11430]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11561 (casual)
import _mod11390 from "module_11390" /* 11390 */;
import _mod11423 from "module_11423" /* 11423 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11430 */;
import _mod11562 from "module_11562" /* 11562 */;
import _mod11564 from "module_11564" /* 11564 */;
import _mod11565 from "module_11565" /* 11565 */;
import _mod11566 from "module_11566" /* 11566 */;
import _mod11567 from "module_11567" /* 11567 */;
import _mod11568 from "module_11568" /* 11568 */;
import _mod11569 from "module_11569" /* 11569 */;
import _mod11570 from "module_11570" /* 11570 */;
import _mod11571 from "module_11571" /* 11571 */;
import _mod11572 from "module_11572" /* 11572 */;
import _mod11573 from "module_11573" /* 11573 */;
import _mod11574 from "module_11574" /* 11574 */;
import _mod11575 from "module_11575" /* 11575 */;
import _mod11576 from "module_11576" /* 11576 */;
import _mod11577 from "module_11577" /* 11577 */;
import _mod11578 from "module_11578" /* 11578 */;
import _mod11579 from "module_11579" /* 11579 */;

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
  items = [new module_11423.default(flag2), , , , , , , , , ];
  new module_11423.default(flag2);
  items[1] = new module_11562.default();
  new module_11562.default();
  items[2] = new module_11564.default();
  new module_11564.default();
  items[3] = new module_11565.default();
  new module_11565.default();
  items[4] = new module_11576.default();
  new module_11576.default();
  items[5] = new module_11567.default();
  new module_11567.default();
  items[6] = new module_11568.default();
  new module_11568.default();
  items[7] = new module_11569.default(flag);
  new module_11569.default(flag);
  items[8] = new module_11570.default(flag);
  new module_11570.default(flag);
  items[9] = new module_11571.default(flag);
  new module_11571.default(flag);
  items1 = [new module_11579.default(), , ];
  new module_11579.default();
  items1[1] = new module_11573.default();
  new module_11573.default();
  items1[2] = new module_11572.default();
  new module_11572.default();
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
  const _default = new module_11574.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11575.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11566.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11577.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11578.default();
  unshift5(_default4);
  return tmp;
}
const module_11562 = fn(_mod11562);
const module_11564 = fn(_mod11564);
const module_11565 = fn(_mod11565);
const module_11566 = fn(_mod11566);
const module_11567 = fn(_mod11567);
const module_11568 = fn(_mod11568);
const module_11569 = fn(_mod11569);
const module_11570 = fn(_mod11570);
const module_11571 = fn(_mod11571);
const module_11572 = fn(_mod11572);
const module_11573 = fn(_mod11573);
const module_11574 = fn(_mod11574);
const module_11575 = fn(_mod11575);
const module_11576 = fn(_mod11576);
const module_11577 = fn(_mod11577);
const module_11423 = fn(_mod11423);
const module_11578 = fn(_mod11578);
const module_11579 = fn(_mod11579);
const Chrono = _mod11390.Chrono;
const configuration = createConfiguration(false, false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11574.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11575.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11566.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11577.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11578.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new _mod11390.Chrono(createConfiguration(true, false));
const chrono2 = new _mod11390.Chrono(createConfiguration(false, true));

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
