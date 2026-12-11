// Module ID: 16400
// Function ID: 16401
// Name: gameProfile
// Dependencies: [5, 5920, 1071, 16396, 16379, 16371, 7790, 16397, 16401, 9400, 16402, 9403, 9408, 2]

// Module 16400 (gameProfile)
import Constants2 from "Constants" /* 5920 */;
import _asyncToGeneratorDefault from "_asyncToGenerator" /* 16396 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import Constants from "Constants" /* 1071 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 16379 */;
import size from "module_2" /* 2 */;

let c0, c1;

let RPCCommands;
let closure_4;
const RPC_EMBEDDED_APP_SCOPE = Constants2.RPC_EMBEDDED_APP_SCOPE;
({ RPCCommands, RPCErrors: closure_4 } = Constants);
let closure_5 = _asyncToGeneratorDefault({ cooldownMs: 1000 });
let obj = {};
const OPEN_GAME_PROFILE = RPCCommands.OPEN_GAME_PROFILE;
let obj2 = {
  scope: RPC_EMBEDDED_APP_SCOPE,
  handler(arg0) {
    let args;
    ({ socket: require, args } = arg0);
    ({ game_id: importDefault, application_id: dependencyMap } = args);
    return (async function(arg0, value) {
      let v1;
      let v3;
      if (c0 === 2) {
        c0 = 3;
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
          let obj;
          c0 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c0 = 3;
              throw value;
            } else if (arg0 === 2) {
              c0 = 3;
              let obj3 = { value, done: true };
              return obj3;
            } else {
              const tmp15 = closure_1_2;
              const tmp14 = c1;
              const tmp16 = require;
              const tmp17 = c1(closure_1_2[5])(require);
              const iframeId = tmp17.iframeId;
              if (null == importDefault === (null == dependencyMap)) {
                const obj4 = { errorCode: constants.INVALID_COMMAND };
                const self = this;
                const str = "Pass exactly one of game_id or application_id";
                const self2 = this;
                const tmp8 = new tmp14(tmp15[6])(obj4, "Pass exactly one of game_id or application_id");
                throw tmp8;
              } else {
                const obj8 = c0(tmp15[7]);
                if (obj8.isEmbeddedAppFrameVisible(tmp18)) {
                  c1 = 1;
                  c0 = 1;
                  const obj5 = {
                    value: closure_1_5.runExclusive(tmp16, _asyncToGenerator(function*() {
                                  let obj11;
                                  let gameId = tmp;
                                  const obj6 = { gameId, applicationId };
                                  const user = yield closure_2_1(closure_2_2[8])(obj6);
                                  if (null != user) {
                                    const obj12 = iframeId(closure_2_2[9]);
                                    if (!obj12.isGameDisabled(user)) {
                                      let obj9;
                                      const obj = iframeId(closure_2_2[5]);
                                      gameId = obj.tryValidateEmbeddedAppFrame(user);
                                      let appContextForIframeId = null;
                                      if (null != gameId) {
                                        appContextForIframeId = null;
                                        const obj2 = iframeId(closure_2_2[7]);
                                        if (obj2.isEmbeddedAppFrameVisible(gameId.frame)) {
                                          const obj3 = iframeId(closure_2_2[10]);
                                          appContextForIframeId = obj3.getAppContextForIframeId(closure_129_0);
                                        }
                                      }
                                      if (null == appContextForIframeId) {
                                        obj9 = { opened: false };
                                      } else {
                                        const obj10 = { gameId: user.id, gameProfileModalChecks: obj11, source: iframeId(closure_2_2[12]).GameProfileSources.Frame, appContext: appContextForIframeId };
                                        obj11 = { shouldOpenGameProfile: true, gameId: user.id };
                                        const openGameProfileModal = v1(closure_2_2[11]).openGameProfileModal;
                                        const tmp43 = v1(closure_2_2[11]);
                                        openGameProfileModal(obj10);
                                        obj9 = { opened: true };
                                      }
                                      let c3 = 3;
                                      const obj13 = { value: obj9, done: true };
                                      return obj13;
                                    }
                                  }
                                  return { opened: false };
                                }), { opened: false }),
                    done: false
                  };
                  return obj5;
                } else {
                  obj = { opened: false };
                }
              }
            }
          } else if (arg0 === 1) {
            c0 = 3;
            throw value;
          } else {
            obj = value;
            if (arg0 === 2) {
              c0 = 3;
              let obj6 = { value, done: true };
              return obj6;
            }
          }
          c0 = 3;
          const obj7 = { value: obj, done: true };
          return obj7;
        } catch (tmp10) {
          c0 = 3;
          throw tmp10;
        }
      }
    })();
  }
};
obj[OPEN_GAME_PROFILE] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.OPEN_GAME_PROFILE, obj2);
const result = size.fileFinishedImporting("modules/rpc/server/commands/gameProfile.tsx");

export default obj;
