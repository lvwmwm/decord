// Module ID: 15505
// Function ID: 15506
// Name: SteamContactSyncSettings
// Dependencies: [5, 502, 7571, 1071, 7785, 15504, 572, 2]
// Exports: queueSteamContactSyncSave, saveSteamContactSyncSettings

// Module 15505 (SteamContactSyncSettings)
import Constants from "Constants" /* 1071 */;
import ConnectedAccountsActionCreatorsDefault from "ConnectedAccountsActionCreators" /* 7785 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ConnectedAccountsStore from "ConnectedAccountsStore" /* 7571 */;
import size from "module_2" /* 2 */;

let accounts, c5, c6, id;

let obj = function _saveSteamContactSyncSettings() {
  obj = _asyncToGenerator(async function(arg0, value, arg2) {
    let closure_3;
    let obj12;
    let obj7;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let user;
        let visibility;
        let friendSync;
        let closure_8;
        let getConnection;
        let id2;
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_4 = tmp4;
            user = undefined;
            visibility = undefined;
            friendSync = undefined;
            closure_8 = undefined;
            getConnection = function getConnection() {
              let constants;
              accounts = accounts.getAccounts();
              return accounts.find((type) => type.type === constants.STEAM && !type.revoked);
            };
            id2 = id.getId();
            if (closure_0()) {
              user = getConnection();
              if (null == user) {
                c5 = 1;
                c6 = 1;
                const obj4 = { value: obj7.fetch(), done: false };
                obj7 = ConnectedAccountsActionCreatorsDefault;
                return obj4;
              }
            } else {
              c6 = 3;
              return { value: null, done: true };
            }
          }
        } else if (1 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else if (closure_0()) {
            user = getConnection();
          } else {
            c6 = 3;
            return { value: null, done: true };
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          if (null != id2) {
            const obj11 = closure_132_0(closure_132_2[5]);
            const result = obj11.setSteamContactSyncSettingsApplied(id2, closure_2);
            closure_8 = getConnection();
            let tmp9 = id2 === closure_132_4.getId();
            if (tmp9) {
              id = undefined;
              if (closure_8 != null) {
                id = closure_8.id;
              }
              tmp9 = id === user.id;
            }
            if (tmp9) {
              tmp9 = closure_8.visibility === visibility;
            }
            if (tmp9) {
              tmp9 = closure_8.friendSync === friendSync;
            }
            if (tmp9) {
              const obj8 = { type: "USER_CONNECTION_UPDATE", platformType: closure_132_6.STEAM, id: user.id, visibility: 1, friendSync: true };
              obj = closure_132_1(closure_132_2[6]);
              obj.dispatch(obj8);
            }
          }
          if (closure_1 != null) {
            tmp24();
          }
          const tmp28 = closure_0() || null;
          c6 = 3;
          const obj9 = { value: tmp28, done: true };
          return obj9;
        }
        if (closure_0()) {
          if (null == user) {
            const _Error = Error;
            const self = this;
            const self2 = this;
            const error = new Error("The Steam connection is missing");
            throw error;
          } else {
            visibility = user.visibility;
            friendSync = user.friendSync;
            c5 = 2;
            c6 = 1;
            const obj10 = { value: obj12.update(closure_132_6.STEAM, user.id, { visibility: true, friend_sync: true }), done: false };
            obj12 = closure_132_1(closure_132_2[4]);
            return obj10;
          }
        } else {
          c6 = 3;
          return { value: null, done: true };
        }
      } catch (tmp45) {
        c6 = 3;
        throw tmp45;
      }
    }
  });
  return obj(...arguments);
};
const PlatformTypes = Constants.PlatformTypes;
let closure_7 = Promise.resolve();
let result = size.fileFinishedImporting("modules/nuf/native/SteamContactSyncSettings.tsx");

export function queueSteamContactSyncSave(save) {
  function run() {
    return obj(...arguments);
  }
  function settle() {
    return obj(...arguments);
  }
  let closure_0 = save;
  obj = function _run() {
    let value;
    obj = _asyncToGenerator(async () => {
      let c1;
      let c2;
      let closure_0;
      await value;
      await closure_128_0();
      return arg1;
    });
    return obj(...arguments);
  };
  obj = function _settle() {
    let value;
    obj = _asyncToGenerator(async (arg0, value) => {
      if (c0 === 2) {
        c0 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        let c2;
        try {
          c0 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c0 = 3;
              throw value;
            } else if (arg0 === 2) {
              c0 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              c2 = 1;
              c1 = 2;
              c0 = 1;
              const obj4 = { value, done: false };
              return obj4;
            }
          } else {
            if (1 === tmp3) {
              c2 = 0;
            } else if (arg0 === 1) {
              c0 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 0;
              c0 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              c2 = 0;
            }
            c0 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp4) {
          if (0 === c2) {
            c0 = 3;
            throw tmp4;
          } else {
            c1 = 1;
          }
        }
      }
    });
    return obj(...arguments);
  };
  let closure_1 = closure_7;
  const tmp = run();
  let closure_3 = tmp;
  closure_7 = settle();
  return tmp;
}
export function saveSteamContactSyncSettings(arg0, arg1, c0) {
  return obj(...arguments);
}
