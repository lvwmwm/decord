// Module ID: 21287
// Function ID: 21288
// Name: capitalize
// Dependencies: [21288, 625]

// Module 21287 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21288 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
