// Module ID: 21201
// Function ID: 21202
// Name: capitalize
// Dependencies: [21202, 625]

// Module 21201 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21202 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
