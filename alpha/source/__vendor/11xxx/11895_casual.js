// Module ID: 11895
// Function ID: 11896
// Name: casual
// Dependencies: [11896, 11898, 11899, 11900, 11901, 11902, 11903, 11904, 11905, 11906, 11907, 11908, 11909, 11910, 11911, 11757, 11912, 11913, 11724, 11764]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11895 (casual)
import _mod11724 from "module_11724" /* 11724 */;
import _mod11757 from "module_11757" /* 11757 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11764 */;
import _mod11896 from "module_11896" /* 11896 */;
import _mod11898 from "module_11898" /* 11898 */;
import _mod11899 from "module_11899" /* 11899 */;
import _mod11900 from "module_11900" /* 11900 */;
import _mod11901 from "module_11901" /* 11901 */;
import _mod11902 from "module_11902" /* 11902 */;
import _mod11903 from "module_11903" /* 11903 */;
import _mod11904 from "module_11904" /* 11904 */;
import _mod11905 from "module_11905" /* 11905 */;
import _mod11906 from "module_11906" /* 11906 */;
import _mod11907 from "module_11907" /* 11907 */;
import _mod11908 from "module_11908" /* 11908 */;
import _mod11909 from "module_11909" /* 11909 */;
import _mod11910 from "module_11910" /* 11910 */;
import _mod11911 from "module_11911" /* 11911 */;
import _mod11912 from "module_11912" /* 11912 */;
import _mod11913 from "module_11913" /* 11913 */;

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
  items = [new module_11757.default(flag2), , , , , , , , , ];
  new module_11757.default(flag2);
  items[1] = new module_11896.default();
  new module_11896.default();
  items[2] = new module_11898.default();
  new module_11898.default();
  items[3] = new module_11899.default();
  new module_11899.default();
  items[4] = new module_11910.default();
  new module_11910.default();
  items[5] = new module_11901.default();
  new module_11901.default();
  items[6] = new module_11902.default();
  new module_11902.default();
  items[7] = new module_11903.default(flag);
  new module_11903.default(flag);
  items[8] = new module_11904.default(flag);
  new module_11904.default(flag);
  items[9] = new module_11905.default(flag);
  new module_11905.default(flag);
  items1 = [new module_11913.default(), , ];
  new module_11913.default();
  items1[1] = new module_11907.default();
  new module_11907.default();
  items1[2] = new module_11906.default();
  new module_11906.default();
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
  const _default = new module_11908.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11909.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11900.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11911.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11912.default();
  unshift5(_default4);
  return tmp;
}
const module_11896 = fn(_mod11896);
const module_11898 = fn(_mod11898);
const module_11899 = fn(_mod11899);
const module_11900 = fn(_mod11900);
const module_11901 = fn(_mod11901);
const module_11902 = fn(_mod11902);
const module_11903 = fn(_mod11903);
const module_11904 = fn(_mod11904);
const module_11905 = fn(_mod11905);
const module_11906 = fn(_mod11906);
const module_11907 = fn(_mod11907);
const module_11908 = fn(_mod11908);
const module_11909 = fn(_mod11909);
const module_11910 = fn(_mod11910);
const module_11911 = fn(_mod11911);
const module_11757 = fn(_mod11757);
const module_11912 = fn(_mod11912);
const module_11913 = fn(_mod11913);
const Chrono = _mod11724.Chrono;
const configuration = createConfiguration(false, false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11908.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11909.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11900.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11911.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11912.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new _mod11724.Chrono(createConfiguration(true, false));
const chrono2 = new _mod11724.Chrono(createConfiguration(false, true));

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
