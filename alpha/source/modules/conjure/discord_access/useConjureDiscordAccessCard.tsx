// Module ID: 19415
// Function ID: 19416
// Name: useConjureDiscordAccessCard
// Dependencies: [5, 32, 19, 7806, 5425, 1113, 4381, 504, 7813, 5249, 2]
// Exports: default

// Module 19415 (useConjureDiscordAccessCard)
import intl4 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import shared from "shared" /* 5249 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 5425 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ConjureChatStore from "ConjureChatStore" /* 7806 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureProjectStore = ConjureProjectStore2;
let _require, c3, c4, dependencyMap;

function conjureDiscordAccessAnswer(messages, arg1, stateFromStores1) {
  let closure_0 = arg1;
  const findIndexResult = messages.findIndex((discordAccessRequest) => discordAccessRequest.discordAccessRequest === closure_0);
  if (-1 === findIndexResult) {
    return null;
  } else {
    const intl = intl4.intl;
    const stringResult = intl.string(_modDef4381.Mt9ElY);
    const intl2 = intl4.intl;
    let flag = false;
    const stringResult1 = intl2.string(_modDef4381.peWVwI);
    const substr = messages.slice(findIndexResult + 1);
    const iter = substr[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp5 = nextResult;
      if ("user" === nextResult.role) {
        flag = true;
        if (null != stateFromStores1) {
          if (tmp5.user_id === stateFromStores1) {
            let str = tmp5.content;
            let trimmed = str.trim();
            if (trimmed === stringResult) {
              iter.return();
              let str3 = "allowed";
              return "allowed";
            } else if (tmp11 === stringResult1) {
              iter.return();
              let str2 = "declined";
              return "declined";
            }
          }
        }
      } else {
        let tmp6 = flag;
        if (tmp6) {
          iter.return();
          break;
        }
        return null;
      }
      continue;
    }
  }
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const isProjectOwner = ConjureProjectStore2.isProjectOwner;
const result = size.fileFinishedImporting("modules/conjure/discord_access/useConjureDiscordAccessCard.tsx");

export default function useConjureDiscordAccessCard(arg0, arg1, arg2, arg3) {
  let closure_2;
  let closure_4;
  let ref;
  let tmp10;
  let tmp13;
  let tmp14;
  let tmp8;
  _require = arg0;
  let closure_1 = arg1;
  dependencyMap = arg3;
  let obj = require("get initialized");
  const items = [ConjureProjectStore];
  const items1 = [arg0];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const project = ConjureProjectStore.getProject(closure_0);
    const tmp2 = null != project && isProjectOwner(project);
    return tmp2;
  }, items1);
  let obj2 = require("get initialized");
  const items2 = [ConjureProjectStore];
  const items3 = [arg0];
  const stateFromStores1 = obj2.useStateFromStores(items2, () => {
    const project = ConjureProjectStore.getProject(closure_0);
    let owner_user_id;
    if (project != null) {
      owner_user_id = project.owner_user_id;
    }
    return owner_user_id;
  }, items3);
  let obj3 = require("get initialized");
  const items4 = [ConjureChatStore];
  const items5 = [arg0, arg1, stateFromStores1];
  let stateFromStores2 = obj3.useStateFromStores(items4, () => conjureDiscordAccessAnswer(ConjureChatStore.getMessages(closure_0), closure_1, stateFromStores1), items5);
  let obj4 = react;
  const tmp4 = _slicedToArray;
  const tmp5 = _slicedToArray(react.useState(null), 2);
  _slicedToArray = tmp5[1];
  if (stateFromStores2 == null) {
    stateFromStores2 = tmp5[0];
  }
  let tmp6 = arg2;
  react = obj4.useRef(false);
  [tmp8, ConjureChatStore] = tmp4(obj4.useState(false), 2);
  tmp4(obj4.useState(false), 2);
  [tmp10, ConjureProjectStore] = tmp4(obj4.useState(null), 2);
  tmp4(obj4.useState(null), 2);
  if (arg2) {
    tmp6 = null == stateFromStores2;
  }
  const items6 = [arg0, arg3];
  [][0] = arg3;
  const callback = obj4.useCallback(stateFromStores1(function*(arg0, value) {
    let obj3;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c2;
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_0 = undefined;
            if (null != closure_2) {
              if (!ref.current) {
                ref.current = true;
                ConjureChatStore(true);
                ConjureProjectStore(null);
                c2 = 1;
                c3 = 2;
                c4 = 1;
                const obj5 = { value: obj3.grantConjureDiscordAccess(closure_0), done: false };
                obj3 = closure_0(c2[8]);
                return obj5;
              }
            }
          }
        } else if (1 === c3) {
          c2 = 0;
          closure_129_5.current = false;
          closure_129_6(false);
          const intl = closure_0(c2[5]).intl;
          closure_0 = intl.string(tmp(c2[6])["xSbZZ/"]);
          closure_129_7(closure_0);
          const AccessibilityAnnouncer = closure_0(c2[9]).AccessibilityAnnouncer;
          AccessibilityAnnouncer.announce(closure_0, "assertive");
          c4 = 3;
          const obj6 = { value: undefined, done: true };
          return obj6;
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 0;
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c2 = 0;
          closure_129_6(false);
          closure_129_4("allowed");
          const AccessibilityAnnouncer2 = closure_0(c2[9]).AccessibilityAnnouncer;
          const announce = AccessibilityAnnouncer2.announce;
          const intl2 = closure_0(c2[5]).intl;
          announce(intl2.string(tmp(c2[6])["3uwqln"]), "polite");
          const intl3 = closure_0(c2[5]).intl;
          closure_129_2(intl3.string(tmp(c2[6]).Mt9ElY));
        }
        c4 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp30) {
        if (0 === c2) {
          c4 = 3;
          throw tmp30;
        } else {
          c3 = 1;
        }
      }
    }
  }), items6);
  let obj5 = { answer: stateFromStores2, actions: tmp13, ownerOnly: tmp6 && !stateFromStores, error: tmp14 };
  tmp13 = null;
  if (tmp6) {
    tmp13 = null;
    if (stateFromStores) {
      tmp13 = null;
      if (null != arg3) {
        let obj6 = { allow: callback, decline: tmp12, pending: tmp8 };
        tmp13 = obj6;
      }
    }
  }
  tmp14 = null;
  if (tmp6) {
    tmp14 = tmp10;
  }
  return obj5;
};
export { conjureDiscordAccessAnswer };
