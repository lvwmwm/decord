// Module ID: 16721
// Function ID: 16722
// Dependencies: [16717]

// Module 16721
import _mod16717 from "module_16717" /* 16717 */;


export default !_mod16717(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
