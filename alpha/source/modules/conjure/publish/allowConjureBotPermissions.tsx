// Module ID: 18859
// Function ID: 18860
// Name: allowConjureBotPermissions
// Dependencies: [5, 7799, 7810, 7797, 7755, 15036, 1113, 4338, 2]
// Exports: default

// Module 18859 (allowConjureBotPermissions)
import ConjureActionCreators from "ConjureActionCreators" /* 7755 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7797 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7799 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConjurePreviewAddBotPromptStore from "ConjurePreviewAddBotPromptStore" /* 7810 */;
import size from "module_2" /* 2 */;

let c6, c7, set;

let obj = function _allowConjureBotPermissions() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let closure_3;
    let closure_4;
    let obj10;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "JSON", done: "JSON" };
      }
    } else {
      try {
        let tmp;
        let id;
        let closure_2;
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            let c5 = 0;
            let _Set1;
            tmp = undefined;
            id = undefined;
            const tmp62 = conjureBotPermissions;
            set = tmp62;
            closure_2 = tmp62.conjurePendingBotPermissions;
            c6 = 1;
            c7 = 1;
            const obj7 = { value: obj10.approveConjureBotPermissions(closure_0, closure_1), done: false };
            obj10 = ConjureActionCreators;
            return obj7;
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          let items;
          closure_2 = closure_2(value);
          const _Set = Set;
          if (null == closure_2) {
            items = [];
          } else {
            obj = closure_132_0(closure_132_2[3]);
            items = obj.conjureBotPermissionNames(closure_2);
          }
          const self = this;
          const self2 = this;
          _Set1 = new _Set(items);
          const obj2 = closure_132_0(closure_132_2[3]);
          const result = obj2.conjureBotPermissionNames(closure_1);
          tmp = result.filter((item) => !set.has(item));
          if (0 !== tmp.length) {
            id = closure_132_5.getPrompt(closure_0);
            if (null != id) {
              const obj3 = closure_132_0(closure_132_2[5]);
              if (obj3.conjurePreviewBotAdded(closure_0)) {
                const obj5 = closure_132_0(closure_132_2[5]);
                const result1 = obj5.answerConjurePreviewAddBotPrompt(closure_0, id.id, "added", tmp);
              }
            }
            const intl = closure_132_0(closure_132_2[6]).intl;
            const formatToPlainString = intl.formatToPlainString;
            const obj9 = { permissions: tmp.join(", ") };
            const vdTDw0 = closure_132_1(closure_132_2[7]).vdTDw0;
            closure_132_4(closure_0, formatToPlainString(vdTDw0, obj9));
          }
          c7 = 3;
          return { value: "JSON", done: "JSON" };
        }
      } catch (tmp43) {
        c7 = 3;
        throw tmp43;
      }
    }
  });
  return obj(...arguments);
};
const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/allowConjureBotPermissions.tsx");

export default function allowConjureBotPermissions() {
  return obj(...arguments);
};
