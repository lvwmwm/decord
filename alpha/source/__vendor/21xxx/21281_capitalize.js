// Module ID: 21281
// Function ID: 21282
// Name: capitalize
// Dependencies: [21282, 625]

// Module 21281 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21282 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
