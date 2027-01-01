// Module ID: 16900
// Function ID: 16901
// Dependencies: [16885, 16881, 16901]

// Module 16900
import _mod16881 from "module_16881" /* 16881 */;
import _mod16885 from "module_16885" /* 16885 */;

const prop = Object.getOwnPropertySymbols && !_mod16885(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16881;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16901) && tmp2(16901) < 41;
    const tmp6 = !Symbol.sham && tmp2(16901) && tmp2(16901) < 41;
  }
  return tmp5;
});

export default prop;
