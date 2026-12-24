// Module ID: 16742
// Function ID: 16743
// Dependencies: [16727, 16723, 16743]

// Module 16742
import _mod16723 from "module_16723" /* 16723 */;
import _mod16727 from "module_16727" /* 16727 */;

const prop = Object.getOwnPropertySymbols && !_mod16727(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16723;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16743) && tmp2(16743) < 41;
    const tmp6 = !Symbol.sham && tmp2(16743) && tmp2(16743) < 41;
  }
  return tmp5;
});

export default prop;
