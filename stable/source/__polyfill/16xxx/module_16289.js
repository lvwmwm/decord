// Module ID: 16289
// Function ID: 16290
// Dependencies: [16274, 16270, 16290]

// Module 16289
import _mod16270 from "module_16270" /* 16270 */;
import _mod16274 from "module_16274" /* 16274 */;

const prop = Object.getOwnPropertySymbols && !_mod16274(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16270;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16290) && tmp2(16290) < 41;
    const tmp6 = !Symbol.sham && tmp2(16290) && tmp2(16290) < 41;
  }
  return tmp5;
});

export default prop;
