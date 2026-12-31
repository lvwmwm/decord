// Module ID: 15370
// Function ID: 15371
// Name: escape
// Dependencies: [625, 15371]

// Module 15370 (escape)
import toString from "toString" /* 625 */;

let tmp;
const basePropertyOf = tmp(15371);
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
