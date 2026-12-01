// Module ID: 15760
// Function ID: 15761
// Dependencies: [15745, 15741, 15761]

// Module 15760
import _mod15741 from "module_15741" /* 15741 */;
import _mod15745 from "module_15745" /* 15745 */;

const prop = Object.getOwnPropertySymbols && !_mod15745(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod15741;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(15761) && tmp2(15761) < 41;
    const tmp6 = !Symbol.sham && tmp2(15761) && tmp2(15761) < 41;
  }
  return tmp5;
});

export default prop;
