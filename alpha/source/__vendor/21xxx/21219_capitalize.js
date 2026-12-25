// Module ID: 21219
// Function ID: 21220
// Name: capitalize
// Dependencies: [21220, 625]

// Module 21219 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21220 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
