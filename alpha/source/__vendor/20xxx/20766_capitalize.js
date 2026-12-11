// Module ID: 20766
// Function ID: 20767
// Name: capitalize
// Dependencies: [20767, 625]

// Module 20766 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20767 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
