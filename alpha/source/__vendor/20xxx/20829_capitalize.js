// Module ID: 20829
// Function ID: 20830
// Name: capitalize
// Dependencies: [20830, 625]

// Module 20829 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20830 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
