// Module ID: 20842
// Function ID: 20843
// Name: capitalize
// Dependencies: [20843, 625]

// Module 20842 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20843 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
