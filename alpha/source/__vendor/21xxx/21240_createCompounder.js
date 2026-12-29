// Module ID: 21240
// Function ID: 21241
// Name: createCompounder
// Dependencies: [21241, 21248]

// Module 21240 (createCompounder)
import createCompounder from "createCompounder" /* 21241 */;
import capitalize from "capitalize" /* 21248 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
