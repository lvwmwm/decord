// Module ID: 15759
// Function ID: 15760
// Dependencies: [15744, 15740, 15760]

// Module 15759
import _mod15740 from "module_15740" /* 15740 */;
import _mod15744 from "module_15744" /* 15744 */;

const prop = Object.getOwnPropertySymbols && !_mod15744(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod15740;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(15760) && tmp2(15760) < 41;
    const tmp6 = !Symbol.sham && tmp2(15760) && tmp2(15760) < 41;
  }
  return tmp5;
});

export default prop;
