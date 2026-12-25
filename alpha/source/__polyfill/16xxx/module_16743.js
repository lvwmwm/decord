// Module ID: 16743
// Function ID: 16744
// Dependencies: [16728, 16724, 16744]

// Module 16743
import _mod16724 from "module_16724" /* 16724 */;
import _mod16728 from "module_16728" /* 16728 */;

const prop = Object.getOwnPropertySymbols && !_mod16728(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16724;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16744) && tmp2(16744) < 41;
    const tmp6 = !Symbol.sham && tmp2(16744) && tmp2(16744) < 41;
  }
  return tmp5;
});

export default prop;
