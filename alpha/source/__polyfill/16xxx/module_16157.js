// Module ID: 16157
// Function ID: 16158
// Dependencies: [16142, 16138, 16158]

// Module 16157
import _mod16138 from "module_16138" /* 16138 */;
import _mod16142 from "module_16142" /* 16142 */;

const prop = Object.getOwnPropertySymbols && !_mod16142(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16138;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16158) && tmp2(16158) < 41;
    const tmp6 = !Symbol.sham && tmp2(16158) && tmp2(16158) < 41;
  }
  return tmp5;
});

export default prop;
