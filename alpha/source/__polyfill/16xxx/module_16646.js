// Module ID: 16646
// Function ID: 16647
// Dependencies: [16642, 16643, 16640, 16644, 16641, 16645]

// Module 16646
import _mod16640 from "module_16640" /* 16640 */;
import _mod16641 from "module_16641" /* 16641 */;
import _mod16642 from "module_16642" /* 16642 */;
import _mod16643 from "module_16643" /* 16643 */;
import _mod16644 from "module_16644" /* 16644 */;
import _mod16645 from "module_16645" /* 16645 */;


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
      tmp13 = _mod16642;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "=":
    {
      tmp13 = _mod16642;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "==":
    {
      tmp13 = _mod16642;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "!=":
    {
      return _mod16643(version, version2, arg3);
    }
    case ">":
    {
      return _mod16640(version, version2, arg3);
    }
    case ">=":
    {
      return _mod16644(version, version2, arg3);
    }
    case "<":
    {
      return _mod16641(version, version2, arg3);
    }
    case "<=":
    {
      return _mod16645(version, version2, arg3);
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
