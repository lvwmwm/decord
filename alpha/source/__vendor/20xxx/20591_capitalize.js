// Module ID: 20591
// Function ID: 20592
// Name: capitalize
// Dependencies: [20592, 625]

// Module 20591 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20592 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
