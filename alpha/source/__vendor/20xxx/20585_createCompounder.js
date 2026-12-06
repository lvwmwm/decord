// Module ID: 20585
// Function ID: 20586
// Name: createCompounder
// Dependencies: [20586, 20593]

// Module 20585 (createCompounder)
import createCompounder from "createCompounder" /* 20586 */;
import capitalize from "capitalize" /* 20593 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
