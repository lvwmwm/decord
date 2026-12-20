// Module ID: 21074
// Function ID: 21075
// Name: capitalize
// Dependencies: [21075, 625]

// Module 21074 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21075 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
