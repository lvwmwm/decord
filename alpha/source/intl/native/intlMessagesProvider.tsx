// Module ID: 21331
// Function ID: 21332
// Name: intlMessagesProvider
// Dependencies: [21332, 1154, 1114, 2]
// Exports: default

// Module 21331 (intlMessagesProvider)
import intl2 from "intl" /* 1114 */;
import _mod1154 from "module_1154" /* 1154 */;
import react_nativeDefault from "react-native" /* 21332 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("intl/native/intlMessagesProvider.tsx");

export default function intlMessagesProvider() {
  let obj = react_nativeDefault;
  const keys = obj.getKeys();
  const mapped = keys.map((item) => {
    const obj = _mod1154;
    const result = obj.runtimeHashMessageKey(item);
    const tmp4 = intl2.t[result];
    let str = "";
    const tmp = require;
    const tmp2 = dependencyMap;
    if (null != tmp4) {
      const intl = tmp(tmp2[2]).intl;
      str = intl.reserialize(tmp4);
    }
    return str;
  });
  const obj2 = react_nativeDefault;
  obj2.valuesResult(mapped);
};
