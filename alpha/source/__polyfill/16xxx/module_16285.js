// Module ID: 16285
// Function ID: 16286
// Dependencies: [16270, 16266, 16286]

// Module 16285
import _mod16266 from "module_16266" /* 16266 */;
import _mod16270 from "module_16270" /* 16270 */;

const prop = Object.getOwnPropertySymbols && !_mod16270(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16266;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16286) && tmp2(16286) < 41;
    const tmp6 = !Symbol.sham && tmp2(16286) && tmp2(16286) < 41;
  }
  return tmp5;
});

export default prop;
