// Module ID: 16591
// Function ID: 16592
// Dependencies: [16587]

// Module 16591
import _mod16587 from "module_16587" /* 16587 */;


export default !_mod16587(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
