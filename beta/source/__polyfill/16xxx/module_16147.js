// Module ID: 16147
// Function ID: 16148
// Dependencies: [16143]

// Module 16147
import _mod16143 from "module_16143" /* 16143 */;


export default !_mod16143(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
