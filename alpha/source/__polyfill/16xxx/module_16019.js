// Module ID: 16019
// Function ID: 16020
// Dependencies: [16015]

// Module 16019
import _mod16015 from "module_16015" /* 16015 */;


export default !_mod16015(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
