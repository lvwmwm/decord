// Module ID: 14960
// Function ID: 14961
// Name: escape
// Dependencies: [625, 14961]

// Module 14960 (escape)
import toString from "toString" /* 625 */;

let tmp;
const basePropertyOf = tmp(14961);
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
