// Module ID: 16732
// Function ID: 16733
// Dependencies: [16717, 16713, 16733]

// Module 16732
import _mod16713 from "module_16713" /* 16713 */;
import _mod16717 from "module_16717" /* 16717 */;

const prop = Object.getOwnPropertySymbols && !_mod16717(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16713;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16733) && tmp2(16733) < 41;
    const tmp6 = !Symbol.sham && tmp2(16733) && tmp2(16733) < 41;
  }
  return tmp5;
});

export default prop;
