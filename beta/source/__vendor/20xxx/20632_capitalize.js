// Module ID: 20632
// Function ID: 20633
// Name: capitalize
// Dependencies: [20633, 625]

// Module 20632 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20633 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
