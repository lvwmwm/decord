// Module ID: 16433
// Function ID: 16434
// Name: userProfile
// Dependencies: [5, 5672, 1389, 5813, 7857, 2]
// Exports: isAnyUserProfileOpen, openUserProfile

// Module 16433 (userProfile)
import showUserProfileActionSheet from "showUserProfileActionSheet" /* 5813 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ActionSheetStore from "ActionSheetStore" /* 5672 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

let c1, c3, key;

const result = size.fileFinishedImporting("modules/rpc/helpers/userProfile.native.tsx");

export function isAnyUserProfileOpen() {
  const stack = ActionSheetStore.getStack();
  return stack.some((key) => {
    key = key.key;
    return key.startsWith(showUserProfileActionSheet.USER_PROFILE_ACTION_SHEET_KEY_PREFIX);
  });
}
export function openUserProfile(arg0) {
  function open() {
    return obj(...arguments);
  }
  ({ userId: require, channelId: importDefault, canOpen: dependencyMap, onOpen: _asyncToGenerator, onClose: ActionSheetStore } = arg0);
  let obj = function _open() {
    obj = _asyncToGenerator(async (arg0, value) => {
      let closure_0;
      let obj6;
      let v1;
      if (c3 === 2) {
        c3 = 3;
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
          c3 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              c2 = 1;
              if (null == authStore.getUser(require)) {
                c1 = 3;
                c3 = 1;
                const obj4 = { value: obj6.getUser(require), done: false };
                obj6 = tmp(c2[4]);
                return obj4;
              }
            }
          } else {
            if (1 === c1) {
              c2 = 0;
              closure_128_4();
            } else if (2 === c1) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 0;
                c3 = 3;
                const obj5 = { value, done: true };
                return obj5;
              } else {
                closure_128_3();
                c2 = 0;
              }
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 0;
              c3 = 3;
              obj = { value, done: true };
              return obj;
            }
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
          if (null != authStore.getUser(closure_128_0)) {
            let tmp15;
            if (closure_128_2 != null) {
              tmp15 = closure_128_2();
            }
            if (false !== tmp15) {
              const obj7 = { userId: closure_128_0, channelId: closure_128_1, onClose: closure_128_4 };
              c1 = 2;
              c3 = 1;
              const obj8 = { value: c1(c2[3])(obj7), done: false };
              return obj8;
            }
          }
          closure_128_4();
          c2 = 0;
          c3 = 3;
          const obj9 = { value: undefined, done: true };
          return obj9;
        } catch (tmp28) {
          if (0 === c2) {
            c3 = 3;
            throw tmp28;
          } else {
            c1 = 1;
          }
        }
      }
    });
    return obj(...arguments);
  };
  const tmp = open();
  return true;
}
