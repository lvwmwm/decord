// Module ID: 16170
// Function ID: 16171
// Dependencies: [16155, 16151, 16171]

// Module 16170
import _mod16151 from "module_16151" /* 16151 */;
import _mod16155 from "module_16155" /* 16155 */;

const prop = Object.getOwnPropertySymbols && !_mod16155(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16151;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16171) && tmp2(16171) < 41;
    const tmp6 = !Symbol.sham && tmp2(16171) && tmp2(16171) < 41;
  }
  return tmp5;
});

export default prop;
