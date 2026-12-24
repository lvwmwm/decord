// Module ID: 21218
// Function ID: 21219
// Name: capitalize
// Dependencies: [21219, 625]

// Module 21218 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21219 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
