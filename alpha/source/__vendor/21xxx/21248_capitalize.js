// Module ID: 21248
// Function ID: 21249
// Name: capitalize
// Dependencies: [21249, 625]

// Module 21248 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21249 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
