// Module ID: 5145
// Function ID: 5146
// Name: getBurstAnimation
// Dependencies: [5, 5146, 5147, 5148, 5149, 5150, 5151, 5152, 5153, 5154, 5155, 5156, 5157, 5158, 5159, 5160, 5161, 5162, 5163, 5164, 5165, 5166, 5167, 5168, 5169, 5170, 5171, 5172, 5173, 5174, 5175, 5176, 5177, 5178, 5179, 5180, 5181, 5182, 1117, 2]
// Exports: getBurstAnimation

// Module 5145 (getBurstAnimation)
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
