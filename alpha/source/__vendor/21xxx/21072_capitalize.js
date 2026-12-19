// Module ID: 21072
// Function ID: 21073
// Name: capitalize
// Dependencies: [21073, 625]

// Module 21072 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21073 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
