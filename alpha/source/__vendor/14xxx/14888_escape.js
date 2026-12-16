// Module ID: 14888
// Function ID: 14889
// Name: escape
// Dependencies: [625, 14889]

// Module 14888 (escape)
import toString from "toString" /* 625 */;

let tmp;
const basePropertyOf = tmp(14889);
tmp = /[&<>"']/g;
const re2 = tmp;
const regex = RegExp(tmp.source);

export default function escape(arg0) {
  const str = toString(arg0);
  let replaced = str;
  if (replaced) {
    replaced = str;
    if (regex.test(str)) {
      replaced = str.replace(re2, basePropertyOf);
    }
  }
  return replaced;
};
