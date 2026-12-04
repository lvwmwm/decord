// Module ID: 16029
// Function ID: 16030
// Dependencies: [16014, 16010, 16030]

// Module 16029
import _mod16010 from "module_16010" /* 16010 */;
import _mod16014 from "module_16014" /* 16014 */;

const prop = Object.getOwnPropertySymbols && !_mod16014(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16010;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16030) && tmp2(16030) < 41;
    const tmp6 = !Symbol.sham && tmp2(16030) && tmp2(16030) < 41;
  }
  return tmp5;
});

export default prop;
