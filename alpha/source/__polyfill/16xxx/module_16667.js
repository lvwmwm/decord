// Module ID: 16667
// Function ID: 16668
// Dependencies: [16663, 16664, 16661, 16665, 16662, 16666]

// Module 16667
import _mod16661 from "module_16661" /* 16661 */;
import _mod16662 from "module_16662" /* 16662 */;
import _mod16663 from "module_16663" /* 16663 */;
import _mod16664 from "module_16664" /* 16664 */;
import _mod16665 from "module_16665" /* 16665 */;
import _mod16666 from "module_16666" /* 16666 */;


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
      tmp13 = _mod16663;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "=":
    {
      tmp13 = _mod16663;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "==":
    {
      tmp13 = _mod16663;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "!=":
    {
      return _mod16664(version, version2, arg3);
    }
    case ">":
    {
      return _mod16661(version, version2, arg3);
    }
    case ">=":
    {
      return _mod16665(version, version2, arg3);
    }
    case "<":
    {
      return _mod16662(version, version2, arg3);
    }
    case "<=":
    {
      return _mod16666(version, version2, arg3);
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
