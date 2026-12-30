// Module ID: 21274
// Function ID: 21275
// Name: capitalize
// Dependencies: [21275, 625]

// Module 21274 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21275 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
