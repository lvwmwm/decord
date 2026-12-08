// Module ID: 20648
// Function ID: 20649
// Name: createCompounder
// Dependencies: [20649, 20656]

// Module 20648 (createCompounder)
import createCompounder from "createCompounder" /* 20649 */;
import capitalize from "capitalize" /* 20656 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
