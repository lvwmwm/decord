// Module ID: 19257
// Function ID: 19258
// Name: ConjureBotPermissionsTip
// Dependencies: [5, 19, 21, 7815, 19258, 5953, 1113, 4381, 19259, 19260, 10873, 19248, 2]

// Module 19257 (ConjureBotPermissionsTip)
import Fragment from "Fragment" /* 21 */;
import conjureBotPermissionsTip from "conjureBotPermissionsTip" /* 19248 */;
import askConjureToRemoveBotPermissionsDefault from "askConjureToRemoveBotPermissions" /* 19259 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let c1, c4, closure_2, ref;

function BotPermissionsHint(allowableBotPermissions) {
  let closure_3;
  let formatResult;
  let pendingBotPermissions;
  ({ projectId: require, pendingBotPermissions } = allowableBotPermissions);
  allowableBotPermissions = allowableBotPermissions.allowableBotPermissions;
  const copy = allowableBotPermissions.copy;
  react = undefined;
  _asyncToGenerator = react.useRef(false);
  react = react.useRef(false);
  if (null != pendingBotPermissions) {
    if (null != copy) {
      let tmp = pendingBotPermissions;
      if ("allow" === copy) {
        if (allowableBotPermissions == null) {
          allowableBotPermissions = pendingBotPermissions;
        }
        tmp = allowableBotPermissions;
      }
      const tmp3 = allowableBotPermissions;
      let obj = require("conjureBotPermissions");
      const result = obj.conjureBotPermissionNames(tmp);
      const joined = result.join(", ");
      let closure_0 = _asyncToGenerator(async (arg0, value) => {
        let intl;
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
          try {
            c4 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else if (null != closure_2) {
                if (!ref.current) {
                  ref.current = true;
                  ref = 2;
                  c1 = 3;
                  c4 = 1;
                  const obj4 = { value: pendingBotPermissions(allowableBotPermissions[4])(tmp, tmp22), done: false };
                  return obj4;
                }
              }
            } else if (1 === c1) {
              ref = 0;
              ref.current = false;
              throw closure_2;
            } else {
              if (2 === c1) {
                ref = 1;
                const obj5 = { text: intl.string(pendingBotPermissions(allowableBotPermissions[7])["Cf+Xxg"]), variant: "critical" };
                const open = pendingBotPermissions(allowableBotPermissions[5]).open;
                const tmp10 = pendingBotPermissions(allowableBotPermissions[5]);
                intl = tmp(allowableBotPermissions[6]).intl;
                open("CONJURE_BOT_PERMISSIONS_ALLOW_FAILED", obj5);
              } else if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                ref = 0;
                ref.current = false;
                c4 = 3;
                const obj = { value, done: true };
                return obj;
              } else {
                ref = 1;
              }
              ref = 0;
              ref.current = false;
            }
            c4 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          } catch (tmp28) {
            closure_2 = tmp28;
            if (0 === ref) {
              c4 = 3;
              throw tmp28;
            } else if (1 === tmp30) {
              c1 = 1;
            } else {
              c1 = 2;
            }
          }
        }
      });
      function onRemove() {
        if (!ref.current) {
          ref.current = true;
          if (!askConjureToRemoveBotPermissionsDefault(require, pendingBotPermissions)) {
            ref.current = false;
          }
        }
      }
      let obj2 = { icon: require("ShieldIcon").ShieldIcon, children: formatResult };
      const tmp6 = jsx;
      const tmp8 = pendingBotPermissions(allowableBotPermissions[9]);
      if ("turned_off" === copy) {
        const intl4 = tmp2(tmp3[6]).intl;
        let obj3 = { permissions: joined, count: result.length, onRemove };
        formatResult = intl4.format(tmp7(tmp3[7])["R/h9HT"], obj3);
      } else if ("remove" === copy) {
        const intl3 = tmp2(tmp3[6]).intl;
        let obj4 = { permissions: joined, count: result.length, onRemove };
        formatResult = intl3.format(tmp7(tmp3[7]).SKdPYf, obj4);
      } else {
        function onAllow() {
          return closure_0(...arguments);
        }
        if ("allow_or_remove" === copy) {
          const intl2 = tmp2(tmp3[6]).intl;
          let obj5 = { permissions: joined, onAllow, onRemove };
          formatResult = intl2.format(tmp7(tmp3[7]).cfst54, obj5);
        } else {
          let intl = tmp2(tmp3[6]).intl;
          const obj6 = { permissions: joined, onAllow };
          formatResult = intl.format(tmp7(tmp3[7]).wROpSg, obj6);
        }
      }
      return tmp6(tmp8, obj2);
    }
  }
  return null;
}
let _asyncToGenerator = _asyncToGenerator_mod;
let react = react_mod;
const jsx = Fragment.jsx;
let obj = {
  render(arg0, context) {
    context = context.context;
    const obj2 = conjureBotPermissionsTip;
    const obj3 = conjureBotPermissionsTip;
    return <BotPermissionsHint projectId={context.projectId} pendingBotPermissions={context.pendingBotPermissions} allowableBotPermissions={obj2.allowableTipBotPermissions(context)} copy={obj3.botPermissionsHintCopy(context)} />;
  }
};
const merged = Object.assign(conjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP_BASE);
let result = size.fileFinishedImporting("modules/conjure/tips/native/ConjureBotPermissionsTip.tsx");

export const CONJURE_BOT_PERMISSIONS_TIP = obj;
