// Module ID: 21105
// Function ID: 21106
// Name: createCompounder
// Dependencies: [21106, 21113]

// Module 21105 (createCompounder)
import createCompounder from "createCompounder" /* 21106 */;
import capitalize from "capitalize" /* 21113 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
