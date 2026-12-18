// Module ID: 14802
// Function ID: 14803
// Name: escape
// Dependencies: [625, 14803]

// Module 14802 (escape)
import toString from "toString" /* 625 */;

let tmp;
const basePropertyOf = tmp(14803);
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
