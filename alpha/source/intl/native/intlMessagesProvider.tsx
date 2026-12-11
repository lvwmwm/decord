// Module ID: 21058
// Function ID: 21059
// Name: intlMessagesProvider
// Dependencies: [21059, 1153, 1113, 2]
// Exports: default

// Module 21058 (intlMessagesProvider)
import intl2 from "intl" /* 1113 */;
import _mod1153 from "module_1153" /* 1153 */;
import react_nativeDefault from "react-native" /* 21059 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("intl/native/intlMessagesProvider.tsx");

export default function intlMessagesProvider() {
  let obj = react_nativeDefault;
  const keys = obj.getKeys();
  const mapped = keys.map((item) => {
    const obj = _mod1153;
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
