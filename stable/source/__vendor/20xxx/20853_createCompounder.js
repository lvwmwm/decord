// Module ID: 20853
// Function ID: 20854
// Name: createCompounder
// Dependencies: [20854, 20861]

// Module 20853 (createCompounder)
import createCompounder from "createCompounder" /* 20854 */;
import capitalize from "capitalize" /* 20861 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
