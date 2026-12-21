// Module ID: 21080
// Function ID: 21081
// Name: capitalize
// Dependencies: [21081, 625]

// Module 21080 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21081 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
