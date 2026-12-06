// Module ID: 20593
// Function ID: 20594
// Name: capitalize
// Dependencies: [20594, 625]

// Module 20593 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20594 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
