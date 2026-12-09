// Module ID: 20641
// Function ID: 20642
// Name: capitalize
// Dependencies: [20642, 625]

// Module 20641 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20642 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
