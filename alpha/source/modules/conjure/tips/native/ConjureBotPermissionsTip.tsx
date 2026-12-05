// Module ID: 19072
// Function ID: 19073
// Name: ConjureBotPermissionsTip
// Dependencies: [5, 19, 21, 19073, 10761, 1113, 4338, 7797, 18859, 5898, 19063, 2]

// Module 19072 (ConjureBotPermissionsTip)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7797 */;
import ShieldIcon from "ShieldIcon" /* 10761 */;
import conjureBotPermissionsTip from "conjureBotPermissionsTip" /* 19063 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let c4, closure_2, dependencyMap;

function BotPermissionsHint(arg0) {
  let closure_3;
  let pendingBotPermissions;
  let result;
  ({ projectId: require, pendingBotPermissions } = arg0);
  dependencyMap = undefined;
  _asyncToGenerator = react.useRef(false);
  let tmp = null;
  if (null != pendingBotPermissions) {
    const tmp3 = pendingBotPermissions;
    pendingBotPermissions(19073);
    let intl = intl2.intl;
    const format = intl.format;
    let obj2 = {
      permissions: result.join(", "),
      onAllow() {
          return closure_2(...arguments);
        }
    };
    const wROpSg = pendingBotPermissions(4338).wROpSg;
    let obj3 = conjureBotPermissions;
    result = obj3.conjureBotPermissionNames(pendingBotPermissions);
    dependencyMap = _asyncToGenerator(async (arg0, value) => {
      let closure_0;
      let intl;
      let v2;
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
          return { value: "JSON", done: "JSON" };
        }
      } else {
        let c3;
        try {
          c4 = 2;
          if (0 === pendingBotPermissions) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else if (!ref.current) {
              ref.current = true;
              c3 = 2;
              pendingBotPermissions = 3;
              c4 = 1;
              const obj4 = { value: pendingBotPermissions(closure_2[8])(require, pendingBotPermissions), done: false };
              return obj4;
            }
          } else if (1 === pendingBotPermissions) {
            c3 = 0;
            closure_128_3.current = false;
            throw closure_2;
          } else {
            if (2 === pendingBotPermissions) {
              c3 = 1;
              const obj5 = { text: intl.string(pendingBotPermissions(closure_2[6])["Cf+Xxg"]), variant: "critical" };
              const open = pendingBotPermissions(closure_2[9]).open;
              const tmp10 = pendingBotPermissions(closure_2[9]);
              intl = tmp(closure_2[5]).intl;
              open("CONJURE_BOT_PERMISSIONS_ALLOW_FAILED", obj5);
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_128_3.current = false;
              c4 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              c3 = 1;
            }
            c3 = 0;
            closure_128_3.current = false;
          }
          c4 = 3;
          return { value: "JSON", done: "JSON" };
        } catch (tmp28) {
          closure_2 = tmp28;
          if (0 === c3) {
            c4 = 3;
            throw tmp28;
          } else if (1 === tmp30) {
            pendingBotPermissions = 1;
          } else {
            pendingBotPermissions = 2;
          }
        }
      }
    });
    tmp = <tmp5 icon={ShieldIcon.ShieldIcon}>{format(wROpSg, obj2)}</tmp5>;
  }
  return tmp;
}
let _asyncToGenerator = _asyncToGenerator_mod;
const jsx = Fragment.jsx;
let obj = {
  render(arg0, context) {
    let prop;
    context = context.context;
    const publish = context.publish;
    const obj = { projectId: context.projectId, pendingBotPermissions: prop };
    prop = undefined;
    const tmp = jsx;
    const tmp2 = BotPermissionsHint;
    if (publish != null) {
      prop = publish.pendingBotPermissions;
    }
    if (prop == null) {
      prop = null;
    }
    return tmp(tmp2, obj);
  }
};
const merged = Object.assign(conjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP_BASE);
let result = size.fileFinishedImporting("modules/conjure/tips/native/ConjureBotPermissionsTip.tsx");

export const CONJURE_BOT_PERMISSIONS_TIP = obj;
