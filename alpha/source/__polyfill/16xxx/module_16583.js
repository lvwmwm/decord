// Module ID: 16583
// Function ID: 16584
// Dependencies: [16579, 16580, 16577, 16581, 16578, 16582]

// Module 16583
import _mod16577 from "module_16577" /* 16577 */;
import _mod16578 from "module_16578" /* 16578 */;
import _mod16579 from "module_16579" /* 16579 */;
import _mod16580 from "module_16580" /* 16580 */;
import _mod16581 from "module_16581" /* 16581 */;
import _mod16582 from "module_16582" /* 16582 */;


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
      tmp13 = _mod16579;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "=":
    {
      tmp13 = _mod16579;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "==":
    {
      tmp13 = _mod16579;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "!=":
    {
      return _mod16580(version, version2, arg3);
    }
    case ">":
    {
      return _mod16577(version, version2, arg3);
    }
    case ">=":
    {
      return _mod16581(version, version2, arg3);
    }
    case "<":
    {
      return _mod16578(version, version2, arg3);
    }
    case "<=":
    {
      return _mod16582(version, version2, arg3);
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
