// Module ID: 20750
// Function ID: 20751
// Name: capitalize
// Dependencies: [20751, 625]

// Module 20750 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20751 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
