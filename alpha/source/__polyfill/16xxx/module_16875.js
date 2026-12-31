// Module ID: 16875
// Function ID: 16876
// Dependencies: [16871]

// Module 16875
import _mod16871 from "module_16871" /* 16871 */;


export default !_mod16871(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
