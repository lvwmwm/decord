// Module ID: 20834
// Function ID: 20835
// Name: createCompounder
// Dependencies: [20835, 20842]

// Module 20834 (createCompounder)
import createCompounder from "createCompounder" /* 20835 */;
import capitalize from "capitalize" /* 20842 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
