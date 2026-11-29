// Module ID: 20191
// Function ID: 20192
// Name: createCompounder
// Dependencies: [20192, 20199]

// Module 20191 (createCompounder)
import createCompounder from "createCompounder" /* 20192 */;
import capitalize from "capitalize" /* 20199 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
