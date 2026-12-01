// Module ID: 14154
// Function ID: 14155
// Name: escape
// Dependencies: [625, 14155]

// Module 14154 (escape)
import toString from "toString" /* 625 */;

let tmp;
const basePropertyOf = tmp(14155);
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
