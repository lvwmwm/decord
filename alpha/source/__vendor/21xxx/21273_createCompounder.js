// Module ID: 21273
// Function ID: 21274
// Name: createCompounder
// Dependencies: [21274, 21281]

// Module 21273 (createCompounder)
import createCompounder from "createCompounder" /* 21274 */;
import capitalize from "capitalize" /* 21281 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
