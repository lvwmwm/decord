// Module ID: 15596
// Function ID: 15597
// Dependencies: [15592, 15593, 15590, 15594, 15591, 15595]

// Module 15596
import _mod15590 from "module_15590" /* 15590 */;
import _mod15591 from "module_15591" /* 15591 */;
import _mod15592 from "module_15592" /* 15592 */;
import _mod15593 from "module_15593" /* 15593 */;
import _mod15594 from "module_15594" /* 15594 */;
import _mod15595 from "module_15595" /* 15595 */;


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
      tmp13 = _mod15592;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "=":
    {
      tmp13 = _mod15592;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "==":
    {
      tmp13 = _mod15592;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "!=":
    {
      return _mod15593(version, version2, arg3);
    }
    case ">":
    {
      return _mod15590(version, version2, arg3);
    }
    case ">=":
    {
      return _mod15594(version, version2, arg3);
    }
    case "<":
    {
      return _mod15591(version, version2, arg3);
    }
    case "<=":
    {
      return _mod15595(version, version2, arg3);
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
