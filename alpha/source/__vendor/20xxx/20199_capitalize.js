// Module ID: 20199
// Function ID: 20200
// Name: capitalize
// Dependencies: [20200, 625]

// Module 20199 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20200 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
