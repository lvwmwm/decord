// Module ID: 16380
// Function ID: 16381
// Dependencies: [16376, 16377, 16374, 16378, 16375, 16379]

// Module 16380
import _mod16374 from "module_16374" /* 16374 */;
import _mod16375 from "module_16375" /* 16375 */;
import _mod16376 from "module_16376" /* 16376 */;
import _mod16377 from "module_16377" /* 16377 */;
import _mod16378 from "module_16378" /* 16378 */;
import _mod16379 from "module_16379" /* 16379 */;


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
      tmp13 = _mod16376;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "=":
    {
      tmp13 = _mod16376;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "==":
    {
      tmp13 = _mod16376;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "!=":
    {
      return _mod16377(version, version2, arg3);
    }
    case ">":
    {
      return _mod16374(version, version2, arg3);
    }
    case ">=":
    {
      return _mod16378(version, version2, arg3);
    }
    case "<":
    {
      return _mod16375(version, version2, arg3);
    }
    case "<=":
    {
      return _mod16379(version, version2, arg3);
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
