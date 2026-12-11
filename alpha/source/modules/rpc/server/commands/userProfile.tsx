// Module ID: 16431
// Function ID: 16432
// Name: commands/userProfile
// Dependencies: [5, 5920, 1071, 16396, 16371, 16432, 16397, 16433, 16379, 2]

// Module 16431 (commands/userProfile)
import Constants from "Constants" /* 1071 */;
import Constants2 from "Constants" /* 5920 */;
import validateEmbeddedAppFrameDefault from "validateEmbeddedAppFrame" /* 16371 */;
import _asyncToGeneratorDefault from "_asyncToGenerator" /* 16396 */;
import socketFrameVisibility from "socketFrameVisibility" /* 16397 */;
import getFrameProfileContextDefault from "getFrameProfileContext" /* 16432 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 16379 */;
import size from "module_2" /* 2 */;

let c3, c4, userId;

function openUserProfileForSocket() {
  return obj(...arguments);
}
let value = function _openUserProfileForSocket() {
  let obj = _asyncToGenerator(async function(arg0, value) {
    let closure_129_3;
    let closure_129_4;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let closure_2;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_0 = closure_1;
            const tmp18 = validateEmbeddedAppFrameDefault(closure_0);
            const frame = tmp18.frame;
            let iframeId = tmp18.iframeId;
            ({ guildId: closure_129_3, channelId: closure_129_4 } = getFrameProfileContextDefault(frame));
            const tmp19 = getFrameProfileContextDefault(frame);
            const obj9 = socketFrameVisibility;
            const tmp14 = closure_0;
            const tmp17 = dependencyMap;
            const tmp20 = require;
            if (obj9.isEmbeddedAppFrameVisible(frame)) {
              let tryAcquireResult = null;
              const tmp20Result = tmp20(tmp17[7]);
              if (!tmp20Result.isAnyUserProfileOpen()) {
                tryAcquireResult = closure_2_4.tryAcquire(tmp14);
              }
              if (null == tryAcquireResult) {
                value = { opened: false };
              } else {
                closure_2 = {};
                const self = this;
                const self2 = this;
                const promise = new Promise((fn) => {
                  userId = fn;
                  let c1 = false;
                  iframeId = false;
                  let obj = userId(iframeId[7]);
                  const obj2 = {
                    userId,
                    iframeId,
                    guildId,
                    channelId,
                    canOpen() {
                      const obj = closure_3_0(closure_3_2[6]);
                      const tmp = !obj.isEmbeddedAppFrameVisible(frame);
                      closure_2 = tmp;
                      return !tmp;
                    },
                    onOpen() {
                      const tmp = c1;
                      if (!tmp) {
                        tryAcquireResult({ startCooldown: false });
                        fn(true);
                      }
                    },
                    onClose() {
                      c1 = true;
                      let obj;
                      const tmp = tryAcquireResult;
                      if (closure_2) {
                        obj = { startCooldown: false };
                      }
                      tmp(obj);
                      fn(false);
                    }
                  };
                  if (!obj.openUserProfile(obj2)) {
                    let tmp = tryAcquireResult;
                    tryAcquireResult({ startCooldown: false });
                    fn(false);
                  }
                });
                c3 = 1;
                c4 = 1;
                const obj4 = { value: promise, done: false };
                return obj4;
              }
            } else {
              c4 = 3;
              const obj5 = { value: { opened: false }, done: true };
              return obj5;
            }
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          value = closure_2;
          closure_2.opened = value;
        }
        c4 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } catch (tmp10) {
        c4 = 3;
        throw tmp10;
      }
    }
  });
  return obj(...arguments);
};
const RPC_EMBEDDED_APP_SCOPE = Constants2.RPC_EMBEDDED_APP_SCOPE;
const RPCCommands = Constants.RPCCommands;
let closure_4 = _asyncToGeneratorDefault({ cooldownMs: 1000 });
value = {};
const OPEN_USER_PROFILE = RPCCommands.OPEN_USER_PROFILE;
let obj2 = {
  scope: RPC_EMBEDDED_APP_SCOPE,
  handler(socket) {
    return openUserProfileForSocket(socket.socket, socket.args.user_id);
  }
};
value[OPEN_USER_PROFILE] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.OPEN_USER_PROFILE, obj2);
const result = size.fileFinishedImporting("modules/rpc/server/commands/userProfile.tsx");

export default value;
export { openUserProfileForSocket };
