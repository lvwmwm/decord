// Module ID: 21204
// Function ID: 21205
// Name: capitalize
// Dependencies: [21205, 625]

// Module 21204 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21205 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
