// Module ID: 15539
// Function ID: 15540
// Dependencies: [15535, 15536, 15533, 15537, 15534, 15538]

// Module 15539
import _mod15533 from "module_15533" /* 15533 */;
import _mod15534 from "module_15534" /* 15534 */;
import _mod15535 from "module_15535" /* 15535 */;
import _mod15536 from "module_15536" /* 15536 */;
import _mod15537 from "module_15537" /* 15537 */;
import _mod15538 from "module_15538" /* 15538 */;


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
      tmp13 = _mod15535;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "=":
    {
      tmp13 = _mod15535;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "==":
    {
      tmp13 = _mod15535;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "!=":
    {
      return _mod15536(version, version2, arg3);
    }
    case ">":
    {
      return _mod15533(version, version2, arg3);
    }
    case ">=":
    {
      return _mod15537(version, version2, arg3);
    }
    case "<":
    {
      return _mod15534(version, version2, arg3);
    }
    case "<=":
    {
      return _mod15538(version, version2, arg3);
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
