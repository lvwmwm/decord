// Module ID: 21023
// Function ID: 21024
// Name: capitalize
// Dependencies: [21024, 625]

// Module 21023 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21024 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
