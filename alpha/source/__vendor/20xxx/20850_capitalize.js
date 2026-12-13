// Module ID: 20850
// Function ID: 20851
// Name: capitalize
// Dependencies: [20851, 625]

// Module 20850 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20851 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
