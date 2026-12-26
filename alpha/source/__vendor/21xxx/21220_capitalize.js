// Module ID: 21220
// Function ID: 21221
// Name: capitalize
// Dependencies: [21221, 625]

// Module 21220 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21221 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
