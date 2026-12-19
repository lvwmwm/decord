// Module ID: 12321
// Function ID: 12322
// Name: lurkGuildFromRoute
// Dependencies: [5, 502, 5163, 6702, 5171, 5471, 2]
// Exports: default

// Module 12321 (lurkGuildFromRoute)
import PseudoGuildLookup from "PseudoGuildLookup" /* 5171 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6702 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import GuildStore from "GuildStore" /* 5163 */;
import size from "module_2" /* 2 */;

let c6, c7, closure_4;

let obj = function _lurk() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    let closure_1 = value;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      let c5;
      try {
        let flag;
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
            let closure_3 = tmp;
            c5 = 2;
            const obj6 = GuildActionCreatorsDefault;
            flag = obj6.joinGuild(closure_0, { lurker: true, autoNavigate: false });
            c6 = 3;
            c7 = 1;
            const obj5 = { value: flag, done: false };
            return obj5;
          }
        } else if (1 === c6) {
          c5 = 0;
          flag = closure_131_6.delete(closure_1);
          throw closure_4;
        } else if (2 === c6) {
          c5 = 0;
          closure_131_6.delete(closure_1);
          c7 = 3;
          return { value: false, done: true };
        } else {
          if (3 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              closure_131_6.delete(closure_1);
              c7 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              flag = true !== value.body.show_verification_form;
              if (flag) {
                const obj3 = closure_131_0(closure_131_2[3]);
                flag = obj3.waitForGuild(closure_0);
                c6 = 4;
                c7 = 1;
                const obj8 = { value: flag, done: false };
                return obj8;
              }
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else {
            flag = true;
            if (arg0 === 2) {
              c5 = 0;
              closure_131_6.delete(closure_1);
              c7 = 3;
              obj = { value, done: true };
              return obj;
            }
          }
          c5 = 0;
          closure_131_6.delete(closure_1);
          c7 = 3;
          const obj9 = { value: flag, done: true };
          return obj9;
        }
      } catch (tmp40) {
        closure_4 = tmp40;
        if (0 === c5) {
          c7 = 3;
          throw tmp40;
        } else if (1 === tmp42) {
          c6 = 1;
        } else {
          c6 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
const map = new Map();
let result = size.fileFinishedImporting("modules/lurker_mode/lurkGuildFromRoute.tsx");

export default function lurkGuildFromRoute(id) {
  function lurk() {
    return obj(...arguments);
  }
  if (null != GuildStore.getGuild(id)) {
    return Promise.resolve(true);
  } else {
    const obj3 = PseudoGuildLookup;
    const tmp11 = require;
    if (obj3.isPseudoGuildViewId(id)) {
      return Promise.resolve(false);
    } else {
      const sessionId = AuthenticationStore.getSessionId();
      const tmp11Result = tmp11(5471);
      if (tmp11Result.isValidGuildId(id)) {
        if (null != sessionId) {
          const _HermesInternal = HermesInternal;
          const combined = "" + sessionId + ":" + id;
          let value = map.get(combined);
          const obj2 = map;
          if (null == value) {
            const tmp6 = lurk(id, combined);
            const result = obj2.set(combined, tmp6);
            value = tmp6;
          }
          return value;
        }
      }
      return Promise.resolve(false);
    }
  }
};
