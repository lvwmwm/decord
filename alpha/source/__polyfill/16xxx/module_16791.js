// Module ID: 16791
// Function ID: 16792
// Dependencies: [16787]

// Module 16791
import _mod16787 from "module_16787" /* 16787 */;


export default !_mod16787(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
