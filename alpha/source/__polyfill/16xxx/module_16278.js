// Module ID: 16278
// Function ID: 16279
// Dependencies: [16274]

// Module 16278
import _mod16274 from "module_16274" /* 16274 */;


export default !_mod16274(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
