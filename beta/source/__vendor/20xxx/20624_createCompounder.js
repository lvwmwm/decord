// Module ID: 20624
// Function ID: 20625
// Name: createCompounder
// Dependencies: [20625, 20632]

// Module 20624 (createCompounder)
import createCompounder from "createCompounder" /* 20625 */;
import capitalize from "capitalize" /* 20632 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
