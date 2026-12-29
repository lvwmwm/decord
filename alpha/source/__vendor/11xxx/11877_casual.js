// Module ID: 11877
// Function ID: 11878
// Name: casual
// Dependencies: [11878, 11880, 11881, 11882, 11883, 11884, 11885, 11886, 11887, 11888, 11889, 11890, 11891, 11892, 11893, 11739, 11894, 11895, 11706, 11746]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11877 (casual)
import _mod11706 from "module_11706" /* 11706 */;
import _mod11739 from "module_11739" /* 11739 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11746 */;
import _mod11878 from "module_11878" /* 11878 */;
import _mod11880 from "module_11880" /* 11880 */;
import _mod11881 from "module_11881" /* 11881 */;
import _mod11882 from "module_11882" /* 11882 */;
import _mod11883 from "module_11883" /* 11883 */;
import _mod11884 from "module_11884" /* 11884 */;
import _mod11885 from "module_11885" /* 11885 */;
import _mod11886 from "module_11886" /* 11886 */;
import _mod11887 from "module_11887" /* 11887 */;
import _mod11888 from "module_11888" /* 11888 */;
import _mod11889 from "module_11889" /* 11889 */;
import _mod11890 from "module_11890" /* 11890 */;
import _mod11891 from "module_11891" /* 11891 */;
import _mod11892 from "module_11892" /* 11892 */;
import _mod11893 from "module_11893" /* 11893 */;
import _mod11894 from "module_11894" /* 11894 */;
import _mod11895 from "module_11895" /* 11895 */;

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
  items = [new module_11739.default(flag2), , , , , , , , , ];
  new module_11739.default(flag2);
  items[1] = new module_11878.default();
  new module_11878.default();
  items[2] = new module_11880.default();
  new module_11880.default();
  items[3] = new module_11881.default();
  new module_11881.default();
  items[4] = new module_11892.default();
  new module_11892.default();
  items[5] = new module_11883.default();
  new module_11883.default();
  items[6] = new module_11884.default();
  new module_11884.default();
  items[7] = new module_11885.default(flag);
  new module_11885.default(flag);
  items[8] = new module_11886.default(flag);
  new module_11886.default(flag);
  items[9] = new module_11887.default(flag);
  new module_11887.default(flag);
  items1 = [new module_11895.default(), , ];
  new module_11895.default();
  items1[1] = new module_11889.default();
  new module_11889.default();
  items1[2] = new module_11888.default();
  new module_11888.default();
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
  const _default = new module_11890.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11891.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11882.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11893.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11894.default();
  unshift5(_default4);
  return tmp;
}
const module_11878 = fn(_mod11878);
const module_11880 = fn(_mod11880);
const module_11881 = fn(_mod11881);
const module_11882 = fn(_mod11882);
const module_11883 = fn(_mod11883);
const module_11884 = fn(_mod11884);
const module_11885 = fn(_mod11885);
const module_11886 = fn(_mod11886);
const module_11887 = fn(_mod11887);
const module_11888 = fn(_mod11888);
const module_11889 = fn(_mod11889);
const module_11890 = fn(_mod11890);
const module_11891 = fn(_mod11891);
const module_11892 = fn(_mod11892);
const module_11893 = fn(_mod11893);
const module_11739 = fn(_mod11739);
const module_11894 = fn(_mod11894);
const module_11895 = fn(_mod11895);
const Chrono = _mod11706.Chrono;
const configuration = createConfiguration(false, false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11890.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11891.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11882.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11893.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11894.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new _mod11706.Chrono(createConfiguration(true, false));
const chrono2 = new _mod11706.Chrono(createConfiguration(false, true));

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
