// Module ID: 16531
// Function ID: 16532
// Dependencies: [16527]

// Module 16531
import _mod16527 from "module_16527" /* 16527 */;


export default !_mod16527(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
