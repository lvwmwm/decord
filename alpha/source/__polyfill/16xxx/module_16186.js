// Module ID: 16186
// Function ID: 16187
// Dependencies: [16182]

// Module 16186
import _mod16182 from "module_16182" /* 16182 */;


export default !_mod16182(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
