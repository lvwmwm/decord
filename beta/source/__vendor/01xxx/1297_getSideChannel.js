// Module ID: 1297
// Function ID: 1298
// Name: getSideChannel
// Dependencies: [1298, 1335, 1336, 1300, 1334]

// Module 1297 (getSideChannel)
import _mod1298 from "module_1298" /* 1298 */;
import _mod1300 from "module_1300" /* 1300 */;
import inspect_ from "inspect_" /* 1334 */;
import _mod1335 from "module_1335" /* 1335 */;
import getSideChannelList from "getSideChannelList" /* 1336 */;

let closure_0;

let closure_2 = _mod1298 || _mod1335 || getSideChannelList;
const tmp = _mod1298 || _mod1335 || getSideChannelList;

export default function getSideChannel() {
  let obj = {
    assert(arg0) {
      if (!obj.has(arg0)) {
        const self = this;
        const self2 = this;
        const tmp3 = _mod1300;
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
