// Module ID: 1296
// Function ID: 1297
// Name: getSideChannel
// Dependencies: [1297, 1334, 1335, 1299, 1333]

// Module 1296 (getSideChannel)
import _mod1297 from "module_1297" /* 1297 */;
import _mod1299 from "module_1299" /* 1299 */;
import inspect_ from "inspect_" /* 1333 */;
import _mod1334 from "module_1334" /* 1334 */;
import getSideChannelList from "getSideChannelList" /* 1335 */;

let closure_0;

let closure_2 = _mod1297 || _mod1334 || getSideChannelList;
const tmp = _mod1297 || _mod1334 || getSideChannelList;

export default function getSideChannel() {
  let obj = {
    assert(arg0) {
      if (!obj.has(arg0)) {
        const self = this;
        const self2 = this;
        const tmp3 = _mod1299;
        const tmp32 = new tmp3("Side channel does not contain " + inspect_(arg0));
        throw tmp32;
      }
    },
    delete: (arg0) => {
      const deleteResult = set && set.delete(arg0);
      return deleteResult;
    },
    get(arg0) {
      let value = set;
      obj = set;
      if (value) {
        value = obj.get(arg0);
      }
      return value;
    },
    has(arg0) {
      const hasItem = set && set.has(arg0);
      return hasItem;
    },
    set(arg0, arg1) {
      obj = closure_0;
      if (!obj) {
        const tmp2 = closure_2();
        closure_0 = tmp2;
        obj = tmp2;
      }
      const result = obj.set(arg0, arg1);
    }
  };
  return obj;
};
