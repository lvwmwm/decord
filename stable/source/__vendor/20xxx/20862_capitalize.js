// Module ID: 20862
// Function ID: 20863
// Name: capitalize
// Dependencies: [20863, 625]

// Module 20862 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20863 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
