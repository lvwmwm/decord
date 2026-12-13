// Module ID: 16286
// Function ID: 16287
// Dependencies: [16271, 16267, 16287]

// Module 16286
import _mod16267 from "module_16267" /* 16267 */;
import _mod16271 from "module_16271" /* 16271 */;

const prop = Object.getOwnPropertySymbols && !_mod16271(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16267;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16287) && tmp2(16287) < 41;
    const tmp6 = !Symbol.sham && tmp2(16287) && tmp2(16287) < 41;
  }
  return tmp5;
});

export default prop;
