// Module ID: 16598
// Function ID: 16599
// Dependencies: [16599]

// Module 16598
import prop_mod from "module_16599" /* 16599 */;

let prop = prop_mod;
if (prop) {
  const _Symbol = Symbol;
  prop = !Symbol.sham;
}
if (prop) {
  const _Symbol2 = Symbol;
  prop = typeof Symbol.iterator === "symbol";
}

export default prop;
