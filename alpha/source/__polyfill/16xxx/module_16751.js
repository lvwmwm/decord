// Module ID: 16751
// Function ID: 16752
// Dependencies: [16736, 16732, 16752]

// Module 16751
import _mod16732 from "module_16732" /* 16732 */;
import _mod16736 from "module_16736" /* 16736 */;

const prop = Object.getOwnPropertySymbols && !_mod16736(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16732;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16752) && tmp2(16752) < 41;
    const tmp6 = !Symbol.sham && tmp2(16752) && tmp2(16752) < 41;
  }
  return tmp5;
});

export default prop;
