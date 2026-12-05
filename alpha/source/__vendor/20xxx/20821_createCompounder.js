// Module ID: 20821
// Function ID: 20822
// Name: createCompounder
// Dependencies: [20822, 20829]

// Module 20821 (createCompounder)
import createCompounder from "createCompounder" /* 20822 */;
import capitalize from "capitalize" /* 20829 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
