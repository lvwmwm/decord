// Module ID: 17364
// Function ID: 17365
// Name: useQuestJoinServer
// Dependencies: [5, 32, 19, 9817, 2]
// Exports: useQuestJoinServer

// Module 17364 (useQuestJoinServer)
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let c4, c5;

let _asyncToGenerator = _asyncToGenerator_mod;
const result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/useQuestJoinServer.tsx");

export function useQuestJoinServer(quest) {
  let closure_1;
  let closure_2;
  let first;
  let items;
  let obj = react;
  [first, closure_1] = react.useState("idle");
  _asyncToGenerator = react.useRef(null);
  const userStatus = quest.userStatus;
  let claimedAt;
  if (userStatus != null) {
    claimedAt = userStatus.claimedAt;
  }
  const userStatus2 = quest.userStatus;
  let completedAt;
  const tmp4 = null != claimedAt;
  if (userStatus2 != null) {
    completedAt = userStatus2.completedAt;
  }
  let obj2 = {
    checkState: first,
    checkStatus: obj.useCallback(_asyncToGenerator(async (arg0, value) => {
      let closure_0;
      let obj2;
      let ref;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c3;
        try {
          let c0;
          let tmp;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              quest = tmp4;
              c0 = undefined;
              tmp = undefined;
              if (null == ref.current) {
                const _Symbol = Symbol;
                const SymbolResult = Symbol();
                c0 = SymbolResult;
                ref.current = SymbolResult;
                tmp("checking");
                c3 = 2;
                c4 = 3;
                c5 = 1;
                const obj5 = { value: obj2.checkInPlatformQuest(quest.id), done: false };
                obj2 = quest(tmp[3]);
                return obj5;
              }
            }
          } else if (1 === c4) {
            c3 = 0;
            const tmp43 = ref;
            if (closure_129_2.current === c0) {
              closure_129_2.current = null;
            }
            throw tmp43;
          } else {
            if (2 === c4) {
              c3 = 1;
              if (closure_129_2.current === c0) {
                const _Error = Error;
                let str2 = "failed";
                const tmp28 = closure_129_1;
                if (ref instanceof Error) {
                  str2 = "failed";
                  if ("status" in ref) {
                    str2 = "failed";
                    if (429 === ref.status) {
                      str2 = "rateLimited";
                    }
                  }
                }
                tmp28(str2);
              }
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              if (closure_129_2.current === c0) {
                closure_129_2.current = null;
              }
              c5 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              tmp = value;
              if (closure_129_2.current === c0) {
                let str = "notJoined";
                const tmp11 = closure_129_1;
                if (null != tmp.completedAt) {
                  str = "idle";
                }
                tmp11(str);
              }
              c3 = 1;
            }
            c3 = 0;
            if (closure_129_2.current === c0) {
              closure_129_2.current = null;
            }
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp56) {
          ref = tmp56;
          if (0 === c3) {
            c5 = 3;
            throw tmp56;
          } else if (1 === tmp58) {
            c4 = 1;
          } else {
            c4 = 2;
          }
        }
      }
    }), items),
    claimed: tmp4,
    complete: tmp6
  };
  items = [quest.id];
  return obj2;
}
