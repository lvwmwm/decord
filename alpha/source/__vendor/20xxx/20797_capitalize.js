// Module ID: 20797
// Function ID: 20798
// Name: capitalize
// Dependencies: [20798, 625]

// Module 20797 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20798 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
