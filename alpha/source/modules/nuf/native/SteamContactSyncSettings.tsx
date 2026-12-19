// Module ID: 15565
// Function ID: 15566
// Name: SteamContactSyncSettings
// Dependencies: [5, 502, 7543, 1071, 3, 7757, 15564, 572, 2]
// Exports: queueSteamContactSyncSave, saveSteamContactSyncSettings

// Module 15565 (SteamContactSyncSettings)
import LoggerDefault from "Logger" /* 3 */;
import Constants from "Constants" /* 1071 */;
import ConnectedAccountsActionCreatorsDefault from "ConnectedAccountsActionCreators" /* 7757 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ConnectedAccountsStore from "ConnectedAccountsStore" /* 7543 */;
import size from "module_2" /* 2 */;

let accounts, c10, c9, id;

let obj = function _saveSteamContactSyncSettings() {
  obj = _asyncToGenerator(async function(arg0, value, arg2) {
    let obj14;
    let obj9;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c10 === 2) {
      c10 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      let c8;
      try {
        let user;
        let visibility;
        let friendSync;
        let status3;
        let closure_9;
        let getConnection;
        let id2;
        c10 = 2;
        if (0 === c9) {
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c10 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_6 = tmp;
            user = undefined;
            visibility = undefined;
            friendSync = undefined;
            status3 = undefined;
            closure_9 = undefined;
            getConnection = function getConnection() {
              let constants;
              accounts = accounts.getAccounts();
              return accounts.find((type) => type.type === constants.STEAM && !type.revoked);
            };
            id2 = id.getId();
            if (closure_0()) {
              user = getConnection();
              if (null == user) {
                c9 = 1;
                c10 = 1;
                const obj5 = { value: obj9.fetch(), done: false };
                obj9 = ConnectedAccountsActionCreatorsDefault;
                return obj5;
              }
            } else {
              c10 = 3;
              return { value: null, done: true };
            }
          }
        } else if (1 === c9) {
          if (arg0 === 1) {
            c10 = 3;
            throw value;
          } else if (arg0 === 2) {
            c10 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else if (closure_0()) {
            user = getConnection();
          } else {
            c10 = 3;
            return { value: null, done: true };
          }
        } else if (2 === c9) {
          c8 = 0;
          const status4 = closure_7;
          let status = status4.status;
          const info = closure_134_7.info;
          if (status == null) {
            status = null;
          }
          const obj7 = { status };
          info("Connection settings PATCH failed", obj7);
          throw status4;
        } else if (arg0 === 1) {
          c10 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 0;
          c10 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          status3 = value;
          let status1;
          const info2 = closure_134_7.info;
          if (status3 != null) {
            status1 = status3.status;
          }
          let status2 = status1;
          if (status1 == null) {
            status2 = null;
          }
          obj = { status: status2 };
          info2("Connection settings PATCH completed", obj);
          c8 = 0;
          if (null != id2) {
            const obj13 = closure_134_0(closure_134_2[6]);
            const result = obj13.setSteamContactSyncSettingsApplied(id2, closure_2);
            closure_9 = getConnection();
            let tmp14 = id2 === closure_134_4.getId();
            if (tmp14) {
              id = undefined;
              if (closure_9 != null) {
                id = closure_9.id;
              }
              tmp14 = id === user.id;
            }
            if (tmp14) {
              tmp14 = closure_9.visibility === visibility;
            }
            if (tmp14) {
              tmp14 = closure_9.friendSync === friendSync;
            }
            if (tmp14) {
              const obj10 = { type: "USER_CONNECTION_UPDATE", platformType: closure_134_6.STEAM, id: user.id, visibility: 1, friendSync: true };
              const obj2 = closure_134_1(closure_134_2[7]);
              obj2.dispatch(obj10);
            }
          }
          if (closure_1 != null) {
            closure_1();
          }
          const tmp32 = closure_0() || null;
          c10 = 3;
          const obj11 = { value: tmp32, done: true };
          return obj11;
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
            c8 = 1;
            c9 = 3;
            c10 = 1;
            const obj12 = { value: obj14.update(closure_134_6.STEAM, user.id, { visibility: true, friend_sync: true }), done: false };
            obj14 = closure_134_1(closure_134_2[5]);
            return obj12;
          }
        } else {
          c10 = 3;
          return { value: null, done: true };
        }
      } catch (tmp56) {
        closure_7 = tmp56;
        if (0 === c8) {
          c10 = 3;
          throw tmp56;
        } else {
          c9 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
const PlatformTypes = Constants.PlatformTypes;
const tmp2 = new LoggerDefault("SteamContactSync");
let closure_7 = tmp2;
let closure_8 = Promise.resolve();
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
          return { value: "JSON", done: "+95" };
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
            return { value: "JSON", done: "+95" };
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
  let closure_1 = closure_8;
  const tmp = run();
  let closure_3 = tmp;
  closure_8 = settle();
  return tmp;
}
export function saveSteamContactSyncSettings(arg0, arg1, c0) {
  return obj(...arguments);
}
