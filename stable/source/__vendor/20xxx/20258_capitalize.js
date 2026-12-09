// Module ID: 20258
// Function ID: 20259
// Name: capitalize
// Dependencies: [20259, 625]

// Module 20258 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20259 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
