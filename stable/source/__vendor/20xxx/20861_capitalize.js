// Module ID: 20861
// Function ID: 20862
// Name: capitalize
// Dependencies: [20862, 625]

// Module 20861 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20862 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
