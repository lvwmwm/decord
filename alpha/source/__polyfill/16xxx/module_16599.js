// Module ID: 16599
// Function ID: 16600
// Dependencies: [16584, 16580, 16600]

// Module 16599
import _mod16580 from "module_16580" /* 16580 */;
import _mod16584 from "module_16584" /* 16584 */;

const prop = Object.getOwnPropertySymbols && !_mod16584(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16580;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16600) && tmp2(16600) < 41;
    const tmp6 = !Symbol.sham && tmp2(16600) && tmp2(16600) < 41;
  }
  return tmp5;
});

export default prop;
