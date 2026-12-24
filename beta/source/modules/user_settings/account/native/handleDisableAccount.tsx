// Module ID: 17310
// Function ID: 17311
// Name: handleDisableAccount
// Dependencies: [5, 5260, 1392, 17311, 1114, 7519, 5830, 17267, 2]
// Exports: default

// Module 17310 (handleDisableAccount)
import TeamActionCreatorsDefault from "TeamActionCreators" /* 17311 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import GuildStore from "GuildStore" /* 5260 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

let c1, c3, c5, c6, currentUser, guildsArray;

let obj = function _hasOwnedTeams() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0;
    let obj3;
    let tmp10;
    if (c3 === 2) {
      c3 = 3;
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
        let body;
        c3 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            const id = tmp10;
            currentUser = undefined;
            body = undefined;
            currentUser = currentUser.getCurrentUser();
            if (null == currentUser) {
              c3 = 3;
              return { value: false, done: true };
            } else {
              body = [];
              c2 = 1;
              c1 = 2;
              c3 = 1;
              const obj5 = { value: obj3.fetchTeams(), done: false };
              obj3 = TeamActionCreatorsDefault;
              return obj5;
            }
          }
        } else {
          if (1 === tmp3) {
            c2 = 0;
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 0;
            c3 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            body = value.body;
            c2 = 0;
          }
          c3 = 3;
          const obj6 = { value: body.some((owner_user_id) => owner_user_id.owner_user_id === id.id), done: true };
          return obj6;
        }
      } catch (tmp9) {
        tmp10 = c2;
        if (0 === c2) {
          c3 = 3;
          throw tmp9;
        } else {
          c1 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _showAccountRemovalAlert() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let intl3;
    let intl4;
    function hasOwnedTeams() {
      return closure_1_6(...arguments);
    }
    function hasOwnedGuilds() {
      currentUser = currentUser.getCurrentUser();
      let someResult = null != currentUser;
      if (someResult) {
        guildsArray = guildsArray.getGuildsArray();
        someResult = guildsArray.some((ownerId) => ownerId.ownerId === currentUser.id);
      }
      return someResult;
    }
    function getDeleteAlertProps() {
      let formatted;
      let str2;
      const intl = closure_1_0(body[4]).intl;
      obj = {
        onSubmit(password) {
          obj = closure_1_0(closure_1_2[5]);
          return obj.disableAccount(password, true);
        },
        title: str2.toUpperCase(),
        placeholder: formatted,
        closeOnSuccess: true
      };
      const str = intl.string(closure_1_0(body[4]).t["CIGa+7"]);
      formatted = str.toUpperCase();
      const intl2 = closure_1_0(body[4]).intl;
      str2 = intl2.string(closure_1_0(body[4]).t["8lQ2rR"]);
      return obj;
    }
    function getDisableAlertProps() {
      let formatted;
      let str2;
      const intl = closure_1_0(body[4]).intl;
      obj = {
        onSubmit(password) {
          obj = closure_1_0(closure_1_2[5]);
          return obj.disableAccount(password, false);
        },
        title: str2.toUpperCase(),
        placeholder: formatted,
        closeOnSuccess: true
      };
      const str = intl.string(closure_1_0(body[4]).t["CIGa+7"]);
      formatted = str.toUpperCase();
      const intl2 = closure_1_0(body[4]).intl;
      str2 = intl2.string(closure_1_0(body[4]).t.jf5GGb);
      return obj;
    }
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      let str = "Generator functions may not be called on executing generators";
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
        let title;
        let body;
        let closure_3;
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
            title = undefined;
            body = undefined;
            closure_3 = undefined;
            c3 = 1;
            c4 = 1;
            const obj5 = { value: hasOwnedTeams(), done: false };
            return obj5;
          }
        } else {
          if (1 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else if (value) {
              const obj7 = { title: intl3.string(closure_130_0(closure_130_2[4]).t["Y++oNe"]), body: intl4.format(closure_130_0(closure_130_2[4]).t.alpAUm, { devPortalLink: "https://discord.com/developers/teams" }) };
              const show = closure_130_1(closure_130_2[6]).show;
              const tmp31 = closure_130_1(closure_130_2[6]);
              intl3 = closure_130_0(closure_130_2[4]).intl;
              intl4 = closure_130_0(closure_130_2[4]).intl;
              show(obj7);
            } else if (hasOwnedGuilds()) {
              let intl = closure_130_0(closure_130_2[4]).intl;
              title = intl.string(closure_130_0(closure_130_2[4]).t.vJiTOL);
              let intl2 = closure_130_0(closure_130_2[4]).intl;
              body = intl2.string(closure_130_0(closure_130_2[4]).t.UyVVan);
              const obj8 = { title, body };
              const obj3 = closure_130_1(closure_130_2[6]);
              obj3.show(obj8);
            } else {
              let tmp8;
              const tmp7 = closure_0;
              if (tmp7) {
                tmp8 = getDeleteAlertProps();
              } else {
                tmp8 = getDisableAlertProps();
              }
              closure_3 = tmp8;
              c3 = 2;
              c4 = 1;
              const obj9 = { value: closure_130_1(closure_130_2[7])(closure_3), done: false };
              return obj9;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            obj = { value, done: true };
            return obj;
          }
          c4 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp42) {
        c4 = 3;
        throw tmp42;
      }
    }
  });
  return obj(...arguments);
};
obj = function _handleDisableAccount() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let tmp7;
    function showAccountRemovalAlert() {
      return closure_1_8(...arguments);
    }
    let closure_0 = arg0;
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
      let c4;
      try {
        let closure_2;
        let flag;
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
            closure_2 = tmp;
            let closure_1 = tmp7;
            flag = closure_0;
            if (closure_0 === undefined) {
              flag = false;
            }
            c5 = 1;
            c6 = 1;
            return { value: "formatToPlainString", done: null };
          }
        } else {
          if (1 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              tmp7 = c7;
              if (!tmp7) {
                c7 = true;
                c4 = 1;
                tmp7 = showAccountRemovalAlert(flag);
                c5 = 3;
                c6 = 1;
                const obj5 = { value: tmp7, done: false };
                return obj5;
              }
            }
          } else if (2 === c5) {
            tmp7 = closure_2;
            c4 = 0;
            c7 = false;
            throw closure_3;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c7 = false;
            c6 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c4 = 0;
            c7 = false;
          }
          c6 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp13) {
        closure_3 = tmp13;
        if (0 === c4) {
          c6 = 3;
          throw tmp13;
        } else {
          c5 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
let c7 = false;
const result = size.fileFinishedImporting("modules/user_settings/account/native/handleDisableAccount.tsx");

export default function handleDisableAccount() {
  return obj(...arguments);
};
