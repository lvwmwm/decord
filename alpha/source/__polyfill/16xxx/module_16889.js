// Module ID: 16889
// Function ID: 16890
// Dependencies: [16885]

// Module 16889
import _mod16885 from "module_16885" /* 16885 */;


export default !_mod16885(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
