// Module ID: 11432
// Function ID: 11433
// Name: casual
// Dependencies: [11433, 11435, 11436, 11437, 11438, 11439, 11440, 11441, 11442, 11443, 11444, 11445, 11446, 11447, 11448, 11294, 11449, 11450, 11261, 11301]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11432 (casual)
import _mod11261 from "module_11261" /* 11261 */;
import _mod11294 from "module_11294" /* 11294 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11301 */;
import _mod11433 from "module_11433" /* 11433 */;
import _mod11435 from "module_11435" /* 11435 */;
import _mod11436 from "module_11436" /* 11436 */;
import _mod11437 from "module_11437" /* 11437 */;
import _mod11438 from "module_11438" /* 11438 */;
import _mod11439 from "module_11439" /* 11439 */;
import _mod11440 from "module_11440" /* 11440 */;
import _mod11441 from "module_11441" /* 11441 */;
import _mod11442 from "module_11442" /* 11442 */;
import _mod11443 from "module_11443" /* 11443 */;
import _mod11444 from "module_11444" /* 11444 */;
import _mod11445 from "module_11445" /* 11445 */;
import _mod11446 from "module_11446" /* 11446 */;
import _mod11447 from "module_11447" /* 11447 */;
import _mod11448 from "module_11448" /* 11448 */;
import _mod11449 from "module_11449" /* 11449 */;
import _mod11450 from "module_11450" /* 11450 */;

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
  items = [new module_11294.default(flag2), , , , , , , , , ];
  new module_11294.default(flag2);
  items[1] = new module_11433.default();
  new module_11433.default();
  items[2] = new module_11435.default();
  new module_11435.default();
  items[3] = new module_11436.default();
  new module_11436.default();
  items[4] = new module_11447.default();
  new module_11447.default();
  items[5] = new module_11438.default();
  new module_11438.default();
  items[6] = new module_11439.default();
  new module_11439.default();
  items[7] = new module_11440.default(flag);
  new module_11440.default(flag);
  items[8] = new module_11441.default(flag);
  new module_11441.default(flag);
  items[9] = new module_11442.default(flag);
  new module_11442.default(flag);
  items1 = [new module_11450.default(), , ];
  new module_11450.default();
  items1[1] = new module_11444.default();
  new module_11444.default();
  items1[2] = new module_11443.default();
  new module_11443.default();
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
  const _default = new module_11445.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11446.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11437.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11448.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11449.default();
  unshift5(_default4);
  return tmp;
}
const module_11433 = fn(_mod11433);
const module_11435 = fn(_mod11435);
const module_11436 = fn(_mod11436);
const module_11437 = fn(_mod11437);
const module_11438 = fn(_mod11438);
const module_11439 = fn(_mod11439);
const module_11440 = fn(_mod11440);
const module_11441 = fn(_mod11441);
const module_11442 = fn(_mod11442);
const module_11443 = fn(_mod11443);
const module_11444 = fn(_mod11444);
const module_11445 = fn(_mod11445);
const module_11446 = fn(_mod11446);
const module_11447 = fn(_mod11447);
const module_11448 = fn(_mod11448);
const module_11294 = fn(_mod11294);
const module_11449 = fn(_mod11449);
const module_11450 = fn(_mod11450);
const Chrono = _mod11261.Chrono;
const configuration = createConfiguration(false, false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11445.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11446.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11437.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11448.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11449.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new _mod11261.Chrono(createConfiguration(true, false));
const chrono2 = new _mod11261.Chrono(createConfiguration(false, true));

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
