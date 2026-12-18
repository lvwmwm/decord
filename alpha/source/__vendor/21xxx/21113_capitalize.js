// Module ID: 21113
// Function ID: 21114
// Name: capitalize
// Dependencies: [21114, 625]

// Module 21113 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21114 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
