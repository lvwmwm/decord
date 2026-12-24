// Module ID: 16719
// Function ID: 16720
// Dependencies: [16715]

// Module 16719
import _mod16715 from "module_16715" /* 16715 */;


export default !_mod16715(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
