// Module ID: 16532
// Function ID: 16533
// Dependencies: [16528, 16529, 16526, 16530, 16527, 16531]

// Module 16532
import _mod16526 from "module_16526" /* 16526 */;
import _mod16527 from "module_16527" /* 16527 */;
import _mod16528 from "module_16528" /* 16528 */;
import _mod16529 from "module_16529" /* 16529 */;
import _mod16530 from "module_16530" /* 16530 */;
import _mod16531 from "module_16531" /* 16531 */;


export default function(version, arg1, version2, arg3) {
  let tmp13;
  let tmp13Result;
  switch (arg1) {
    case "===":
    {
      let version3 = version;
      if (typeof version === "object") {
        version3 = version.version;
      }
      let version4 = version2;
      if (typeof version2 === "object") {
        version4 = version2.version;
      }
      return version3 === version4;
    }
    case "!==":
    {
      if (typeof version === "object") {
        const versionValue = version.version;
      }
      if (typeof version2 === "object") {
        version2 = version2.version;
      }
      return version !== version2;
    }
    case "":
    {
      tmp13 = _mod16528;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "=":
    {
      tmp13 = _mod16528;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "==":
    {
      tmp13 = _mod16528;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "!=":
    {
      return _mod16529(version, version2, arg3);
    }
    case ">":
    {
      return _mod16526(version, version2, arg3);
    }
    case ">=":
    {
      return _mod16530(version, version2, arg3);
    }
    case "<":
    {
      return _mod16527(version, version2, arg3);
    }
    case "<=":
    {
      return _mod16531(version, version2, arg3);
    }
    default:
    {
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const self = this;
      const self2 = this;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
    }
  }
};
