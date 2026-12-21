// Module ID: 11758
// Function ID: 11759
// Name: casual
// Dependencies: [11759, 11761, 11762, 11763, 11764, 11765, 11766, 11767, 11768, 11769, 11770, 11771, 11772, 11773, 11774, 11620, 11775, 11776, 11587, 11627]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11758 (casual)
import _mod11587 from "module_11587" /* 11587 */;
import _mod11620 from "module_11620" /* 11620 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11627 */;
import _mod11759 from "module_11759" /* 11759 */;
import _mod11761 from "module_11761" /* 11761 */;
import _mod11762 from "module_11762" /* 11762 */;
import _mod11763 from "module_11763" /* 11763 */;
import _mod11764 from "module_11764" /* 11764 */;
import _mod11765 from "module_11765" /* 11765 */;
import _mod11766 from "module_11766" /* 11766 */;
import _mod11767 from "module_11767" /* 11767 */;
import _mod11768 from "module_11768" /* 11768 */;
import _mod11769 from "module_11769" /* 11769 */;
import _mod11770 from "module_11770" /* 11770 */;
import _mod11771 from "module_11771" /* 11771 */;
import _mod11772 from "module_11772" /* 11772 */;
import _mod11773 from "module_11773" /* 11773 */;
import _mod11774 from "module_11774" /* 11774 */;
import _mod11775 from "module_11775" /* 11775 */;
import _mod11776 from "module_11776" /* 11776 */;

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
  items = [new module_11620.default(flag2), , , , , , , , , ];
  new module_11620.default(flag2);
  items[1] = new module_11759.default();
  new module_11759.default();
  items[2] = new module_11761.default();
  new module_11761.default();
  items[3] = new module_11762.default();
  new module_11762.default();
  items[4] = new module_11773.default();
  new module_11773.default();
  items[5] = new module_11764.default();
  new module_11764.default();
  items[6] = new module_11765.default();
  new module_11765.default();
  items[7] = new module_11766.default(flag);
  new module_11766.default(flag);
  items[8] = new module_11767.default(flag);
  new module_11767.default(flag);
  items[9] = new module_11768.default(flag);
  new module_11768.default(flag);
  items1 = [new module_11776.default(), , ];
  new module_11776.default();
  items1[1] = new module_11770.default();
  new module_11770.default();
  items1[2] = new module_11769.default();
  new module_11769.default();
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
  const _default = new module_11771.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11772.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11763.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11774.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11775.default();
  unshift5(_default4);
  return tmp;
}
const module_11759 = fn(_mod11759);
const module_11761 = fn(_mod11761);
const module_11762 = fn(_mod11762);
const module_11763 = fn(_mod11763);
const module_11764 = fn(_mod11764);
const module_11765 = fn(_mod11765);
const module_11766 = fn(_mod11766);
const module_11767 = fn(_mod11767);
const module_11768 = fn(_mod11768);
const module_11769 = fn(_mod11769);
const module_11770 = fn(_mod11770);
const module_11771 = fn(_mod11771);
const module_11772 = fn(_mod11772);
const module_11773 = fn(_mod11773);
const module_11774 = fn(_mod11774);
const module_11620 = fn(_mod11620);
const module_11775 = fn(_mod11775);
const module_11776 = fn(_mod11776);
const Chrono = _mod11587.Chrono;
const configuration = createConfiguration(false, false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11771.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11772.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11763.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11774.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11775.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new _mod11587.Chrono(createConfiguration(true, false));
const chrono2 = new _mod11587.Chrono(createConfiguration(false, true));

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
