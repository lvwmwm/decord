// Module ID: 20822
// Function ID: 20823
// Name: capitalize
// Dependencies: [20823, 625]

// Module 20822 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20823 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
