// Module ID: 20200
// Function ID: 20201
// Name: capitalize
// Dependencies: [20201, 625]

// Module 20200 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20201 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
