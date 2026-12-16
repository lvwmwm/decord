// Module ID: 21010
// Function ID: 21011
// Name: createCompounder
// Dependencies: [21011, 21018]

// Module 21010 (createCompounder)
import createCompounder from "createCompounder" /* 21011 */;
import capitalize from "capitalize" /* 21018 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
