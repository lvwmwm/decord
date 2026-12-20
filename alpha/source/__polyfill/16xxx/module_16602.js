// Module ID: 16602
// Function ID: 16603
// Dependencies: [16587, 16583, 16603]

// Module 16602
import _mod16583 from "module_16583" /* 16583 */;
import _mod16587 from "module_16587" /* 16587 */;

const prop = Object.getOwnPropertySymbols && !_mod16587(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16583;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16603) && tmp2(16603) < 41;
    const tmp6 = !Symbol.sham && tmp2(16603) && tmp2(16603) < 41;
  }
  return tmp5;
});

export default prop;
