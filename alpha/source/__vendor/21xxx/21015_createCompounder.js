// Module ID: 21015
// Function ID: 21016
// Name: createCompounder
// Dependencies: [21016, 21023]

// Module 21015 (createCompounder)
import createCompounder from "createCompounder" /* 21016 */;
import capitalize from "capitalize" /* 21023 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
