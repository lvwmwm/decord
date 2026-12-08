// Module ID: 20656
// Function ID: 20657
// Name: capitalize
// Dependencies: [20657, 625]

// Module 20656 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20657 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
