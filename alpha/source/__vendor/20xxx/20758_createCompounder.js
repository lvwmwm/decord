// Module ID: 20758
// Function ID: 20759
// Name: createCompounder
// Dependencies: [20759, 20766]

// Module 20758 (createCompounder)
import createCompounder from "createCompounder" /* 20759 */;
import capitalize from "capitalize" /* 20766 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
