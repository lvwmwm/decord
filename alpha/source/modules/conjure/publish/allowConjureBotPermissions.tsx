// Module ID: 19258
// Function ID: 19259
// Name: allowConjureBotPermissions
// Dependencies: [5, 7858, 7815, 7813, 1113, 4381, 2]
// Exports: default

// Module 19258 (allowConjureBotPermissions)
import ConjureActionCreators from "ConjureActionCreators" /* 7813 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7815 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7858 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c6, c7, set;

let obj = function _allowConjureBotPermissions() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let closure_3;
    let obj8;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c7 === 2) {
      c7 = 3;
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
      try {
        let closure_4;
        let closure_2;
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let c4 = 0;
            let closure_5 = tmp;
            let _Set1;
            closure_4 = undefined;
            const tmp43 = conjureBotPermissions;
            set = tmp43;
            closure_2 = tmp43.conjurePendingBotPermissions;
            c6 = 1;
            c7 = 1;
            const obj5 = { value: obj8.approveConjureBotPermissions(closure_0, closure_1), done: false };
            obj8 = ConjureActionCreators;
            return obj5;
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          let items;
          closure_2 = closure_2(value);
          const _Set = Set;
          if (null == closure_2) {
            items = [];
          } else {
            obj = closure_132_0(closure_132_2[2]);
            items = obj.conjureBotPermissionNames(closure_2);
          }
          const self = this;
          const self2 = this;
          _Set1 = new _Set(items);
          const obj2 = closure_132_0(closure_132_2[2]);
          const result = obj2.conjureBotPermissionNames(closure_1);
          closure_4 = result.filter((item) => !set.has(item));
          if (0 !== closure_4.length) {
            const intl = closure_132_0(closure_132_2[4]).intl;
            const formatToPlainString = intl.formatToPlainString;
            const obj7 = { permissions: closure_4.join(", ") };
            const vdTDw0 = closure_132_1(closure_132_2[5]).vdTDw0;
            closure_132_4(closure_0, formatToPlainString(vdTDw0, obj7));
          }
          c7 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp29) {
        c7 = 3;
        throw tmp29;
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
