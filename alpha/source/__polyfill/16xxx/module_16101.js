// Module ID: 16101
// Function ID: 16102
// Dependencies: [16086, 16082, 16102]

// Module 16101
import _mod16082 from "module_16082" /* 16082 */;
import _mod16086 from "module_16086" /* 16086 */;

const prop = Object.getOwnPropertySymbols && !_mod16086(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16082;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16102) && tmp2(16102) < 41;
    const tmp6 = !Symbol.sham && tmp2(16102) && tmp2(16102) < 41;
  }
  return tmp5;
});

export default prop;
