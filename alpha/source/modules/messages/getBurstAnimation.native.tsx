// Module ID: 5003
// Function ID: 5004
// Name: getBurstAnimation
// Dependencies: [5, 5004, 5005, 5006, 5007, 5008, 5009, 5010, 5011, 5012, 5013, 5014, 5015, 5016, 5017, 5018, 5019, 5020, 5021, 5022, 5023, 5024, 5025, 5026, 5027, 5028, 5029, 5030, 5031, 5032, 5033, 5034, 5035, 5036, 5037, 5038, 5039, 5040, 1116, 2]
// Exports: getBurstAnimation

// Module 5003 (getBurstAnimation)
import _asyncToGeneratorDefault from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let obj = {
  load() {
    return require("AssetRegistry");
  }
};
const items = [
  obj,
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  }
];
const obj2 = {
  load() {
    return require("AssetRegistry");
  }
};
const items1 = [
  obj2,
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  },
  {
    load() {
      return require("AssetRegistry");
    }
  }
];
let closure_0 = _asyncToGeneratorDefault((arg0, arg1, arg2) => {
  let closure_4;
  let closure_5;
  closure_0 = arg0;
  let closure_1 = arg1;
  let closure_2 = arg2;
  const length = arg3;
  let c6 = 0;
  let c7 = 0;
  const iter = (function*(arg0, value, arg2) {
    let obj;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        return { value, done: true };
      } else {
        return { value: "JSON", done: "JSON" };
      }
    } else {
      try {
        let burstAnimationHash;
        let flag;
        let tmp4;
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            return { value, done: true };
          } else {
            burstAnimationHash = tmp;
            flag = length;
            if (length === undefined) {
              flag = false;
            }
            burstAnimationHash = undefined;
            tmp4 = undefined;
            c6 = 1;
            c7 = 1;
            return { value: "formatToPlainString", done: true };
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          return { value, done: true };
        } else {
          let tmp5;
          const _HermesInternal = HermesInternal;
          const obj6 = closure_0(closure_1[37]);
          burstAnimationHash = obj6.getBurstAnimationHash("" + closure_0 + closure_1 + closure_2);
          if (flag) {
            tmp5 = closure_2;
          } else {
            tmp5 = length;
          }
          tmp4 = tmp5[burstAnimationHash % length.length];
          c7 = 3;
          const obj5 = { value: obj.loadLottieJson(tmp4.load()), done: true };
          obj = closure_0(closure_1[38]);
          return obj5;
        }
      } catch (tmp17) {
        c7 = 3;
        throw tmp17;
      }
    }
  })();
  iter.next();
  return iter;
});
const result = size.fileFinishedImporting("modules/messages/getBurstAnimation.native.tsx");

export function getBurstAnimation() {
  return closure_0(...arguments);
}
