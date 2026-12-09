// Module ID: 20718
// Function ID: 20719
// Name: capitalize
// Dependencies: [20719, 625]

// Module 20718 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20719 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
