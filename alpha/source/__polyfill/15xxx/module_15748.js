// Module ID: 15748
// Function ID: 15749
// Dependencies: [15744]

// Module 15748
import _mod15744 from "module_15744" /* 15744 */;


export default !_mod15744(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
