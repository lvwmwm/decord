// Module ID: 21018
// Function ID: 21019
// Name: capitalize
// Dependencies: [21019, 625]

// Module 21018 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21019 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
