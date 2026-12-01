// Module ID: 15749
// Function ID: 15750
// Dependencies: [15745]

// Module 15749
import _mod15745 from "module_15745" /* 15745 */;


export default !_mod15745(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
