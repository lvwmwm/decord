// Module ID: 21067
// Function ID: 21068
// Name: capitalize
// Dependencies: [21068, 625]

// Module 21067 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21068 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
