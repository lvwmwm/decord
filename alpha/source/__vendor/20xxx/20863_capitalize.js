// Module ID: 20863
// Function ID: 20864
// Name: capitalize
// Dependencies: [20864, 625]

// Module 20863 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20864 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
