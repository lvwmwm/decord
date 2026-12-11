// Module ID: 16407
// Function ID: 16408
// Name: links
// Dependencies: [5, 5090, 2171, 5920, 1071, 2150, 16396, 1258, 5163, 1381, 16408, 16371, 16409, 5248, 16410, 16397, 5946, 7975, 16411, 7790, 16379, 14341, 14338, 8268, 2157, 16412, 16415, 2]

// Module 16407 (links)
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5163 */;
import CrossPlatformNativeUtilsDefault from "CrossPlatformNativeUtils" /* 5248 */;
import RPCErrorDefault from "RPCError" /* 7790 */;
import openUserSettings from "openUserSettings" /* 8268 */;
import createRpcJoiSchemaObjectDefault from "createRpcJoiSchemaObject" /* 14338 */;
import RPCHelpers from "RPCHelpers" /* 14341 */;
import validateEmbeddedAppFrame from "validateEmbeddedAppFrame" /* 16371 */;
import _asyncToGeneratorDefault from "_asyncToGenerator" /* 16396 */;
import socketFrameVisibility from "socketFrameVisibility" /* 16397 */;
import getEmbeddedActivityPopoutWindowKeyDefault from "getEmbeddedActivityPopoutWindowKey" /* 16408 */;
import internalDeepLinks from "internalDeepLinks" /* 16409 */;
import fetchIsLinkTrusted2 from "fetchIsLinkTrusted" /* 16410 */;
import openActivityShareLinkModal2 from "openActivityShareLinkModal" /* 16412 */;
import getFrameChannelIdDefault from "getFrameChannelId" /* 16415 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5090 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import Constants_mod from "Constants" /* 5920 */;
import Constants_mod2 from "Constants" /* 1071 */;
import Constants_mod3 from "Constants" /* 2150 */;
import CONTEXT_MENU_ICON_NAMES_mod from "CONTEXT_MENU_ICON_NAMES" /* 16379 */;
import size from "module_2" /* 2 */;

let c1, currentEmbeddedActivity, getApplication;

let RPCCommands;
let RPC_AUTHENTICATED_SCOPE;
let RPC_EMBEDDED_APP_SCOPE;
let RPC_SCOPE_CONFIG;
let items1;
let items2;
let items3;
let metroImportAll;
let metroImportDefault;
let metroRequire;
function trackExternalLink(application, arg1, arg2) {
  const str = new URL(arg1);
  const tmp = "client.vibeyard.tools" === str.hostname && "/link" === str.pathname;
  if (tmp) {
    str.search = "";
    str.hash = "";
    str.username = "";
    str.password = "";
  }
  application = application.application;
  let id;
  const track = AnalyticsUtilsDefault.track;
  const RPC_OPEN_EXTERNAL_LINK_CALLED = metroImportAll.RPC_OPEN_EXTERNAL_LINK_CALLED;
  AnalyticsUtilsDefault;
  if (application != null) {
    id = application.id;
  }
  const obj = { application_id: id, url: str.toString(), opened: true };
  track(RPC_OPEN_EXTERNAL_LINK_CALLED, obj);
}
let value = function _openExternalLink() {
  let obj = _asyncToGenerator(async (arg0, arg1) => {
    let closure_2;
    let closure_3;
    let closure_4;
    let application = arg0;
    let closure_1 = arg1;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    return (async function(arg0, value) {
      let tmp;
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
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
          let str1;
          let closure_5;
          c7 = 2;
          let tmp4 = c6;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              let obj3 = { value, done: true };
              return obj3;
            } else {
              const channelId = tmp;
              application = tmp4;
              let application1;
              let embeddedActivityLocationChannelId;
              str1 = undefined;
              closure_5 = undefined;
              application = application.application;
              let id;
              getApplication = getApplication.getApplication;
              if (application != null) {
                id = application.id;
              }
              application1 = getApplication(id);
              const getEmbeddedActivityLocationChannelId = embeddedActivityLocationUtils.getEmbeddedActivityLocationChannelId;
              embeddedActivityLocationUtils;
              currentEmbeddedActivity = currentEmbeddedActivity.getCurrentEmbeddedActivity();
              let _location;
              if (currentEmbeddedActivity != null) {
                _location = currentEmbeddedActivity.location;
              }
              embeddedActivityLocationChannelId = getEmbeddedActivityLocationChannelId(_location);
              let tmp39;
              if (PlatformUtils.isPlatformEmbedded) {
                const obj4 = { application: application1, channelId: embeddedActivityLocationChannelId };
                tmp39 = getEmbeddedActivityPopoutWindowKeyDefault(obj4);
              }
              let internalDeepLink = null;
              const obj6 = validateEmbeddedAppFrame;
              if (null != obj6.tryValidateEmbeddedAppFrame(application)) {
                const obj7 = internalDeepLinks;
                internalDeepLink = obj7.resolveInternalDeepLink(tmp78);
              }
              if (null != internalDeepLink) {
                if (null != tmp39) {
                  const obj8 = CrossPlatformNativeUtilsDefault;
                  obj8.focus(null, true);
                }
                const obj9 = internalDeepLinks;
                if (obj9.openInternalDeepLink(internalDeepLink)) {
                  trackExternalLink(application, closure_1, true);
                  c7 = 3;
                  return { value: { opened: true }, done: true };
                }
              }
              c5 = 1;
              const _URL = URL;
              const self5 = this;
              const self6 = this;
              let str = new URL(tmp78);
              str1 = str.toString();
              if (null != tmp39) {
                const obj10 = CrossPlatformNativeUtilsDefault;
                obj10.focus(tmp39, true);
              }
              let id1;
              const fetchIsLinkTrusted = fetchIsLinkTrusted2.fetchIsLinkTrusted;
              fetchIsLinkTrusted2;
              if (application1 != null) {
                id1 = application1.id;
              }
              c6 = 2;
              c7 = 1;
              const obj11 = { value: fetchIsLinkTrusted(id1, str1), done: false };
              return obj11;
            }
          } else if (1 === tmp4) {
            c5 = 0;
            const _HermesInternal = HermesInternal;
            const self3 = this;
            const self4 = this;
            const obj12 = { errorCode: closure_131_6.INVALID_COMMAND };
            const tmp22 = closure_131_1(closure_131_2[19]);
            const tmp222 = new tmp22(obj12, "Invalid URL: " + closure_1);
            throw tmp222;
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            return { value, done: true };
          } else {
            closure_5 = value;
            const obj15 = closure_131_0(closure_131_2[15]);
            if (obj15.isSocketFrameVisible(application)) {
              let resolved;
              let tmp5 = application;
              const tmp6 = closure_5;
              if (tmp6) {
                closure_131_1(closure_131_2[16])(str1);
                closure_131_11(application, str1, true);
                resolved = Promise.resolve({ opened: true });
              } else {
                const self = this;
                const self2 = this;
                resolved = new Promise((arg0) => {
                  let closure_0 = arg0;
                  let tmp = closure_1_0(application[17]);
                  let obj = {
                    href,
                    shouldConfirm: true,
                    onClick() {
                      return false;
                    },
                    onConfirm() {
                      closure_1(closure_2[16])(href);
                      const str = new URL(href);
                      let tmp5 = "client.vibeyard.tools" === str.hostname;
                      const tmp4 = closure_2_0;
                      if (tmp5) {
                        tmp5 = "/link" === str.pathname;
                      }
                      if (tmp5) {
                        str.search = "";
                        str.hash = "";
                        str.username = "";
                        str.password = "";
                      }
                      application = tmp4.application;
                      let id;
                      const track = tmp(tmp2[7]).track;
                      const RPC_OPEN_EXTERNAL_LINK_CALLED = constants.RPC_OPEN_EXTERNAL_LINK_CALLED;
                      closure_1(closure_2[7]);
                      if (application != null) {
                        id = application.id;
                      }
                      const obj = { application_id: id, url: str.toString(), opened: true };
                      track(RPC_OPEN_EXTERNAL_LINK_CALLED, obj);
                      closure_0({ opened: true });
                    },
                    onCancel() {
                      const str = new URL(href);
                      let tmp2 = "client.vibeyard.tools" === str.hostname;
                      const tmp = closure_2_0;
                      if (tmp2) {
                        tmp2 = "/link" === str.pathname;
                      }
                      if (tmp2) {
                        str.search = "";
                        str.hash = "";
                        str.username = "";
                        str.password = "";
                      }
                      application = tmp.application;
                      let id;
                      const track = closure_1(closure_2[7]).track;
                      const RPC_OPEN_EXTERNAL_LINK_CALLED = constants.RPC_OPEN_EXTERNAL_LINK_CALLED;
                      closure_1(closure_2[7]);
                      if (application != null) {
                        id = application.id;
                      }
                      const obj = { application_id: id, url: str.toString(), opened: false };
                      track(RPC_OPEN_EXTERNAL_LINK_CALLED, obj);
                      closure_0({ opened: false });
                    }
                  };
                  const handleClick = tmp.handleClick;
                  const obj2 = closure_1_0(application[18]);
                  const obj3 = { application, channelId };
                  return handleClick(obj, undefined, undefined, obj2.getActivitiesModalContextKey(obj3));
                });
              }
              value = resolved;
            } else {
              value = { opened: false };
            }
            c5 = 0;
            c7 = 3;
            return { value, done: true };
          }
        } catch (tmp64) {
          const href = tmp64;
          if (0 === c5) {
            c7 = 3;
            throw tmp64;
          } else {
            c6 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
let Constants = Constants_mod2;
({ RPC_AUTHENTICATED_SCOPE, RPC_SCOPE_CONFIG, RPC_EMBEDDED_APP_SCOPE } = Constants);
Constants = Constants_mod2;
({ RPCCommands, RPCErrors: metroRequire, UserSettingsSections: metroImportDefault, AnalyticEvents: metroImportAll } = Constants);
Constants = Constants_mod2;
const items = [, ];
({ AM_HARMONY_PRD_APPLICATION_ID: arr[0], AM_HARMONY_STG_APPLICATION_ID: arr[1] } = Constants);
const set = new Set(items);
let closure_10 = _asyncToGeneratorDefault({ cooldownMs: 1000 });
value = {};
const OPEN_EXTERNAL_LINK = RPCCommands.OPEN_EXTERNAL_LINK;
let CONTEXT_MENU_ICON_NAMES = CONTEXT_MENU_ICON_NAMES_mod;
let obj2 = {
  scope: { [RPC_SCOPE_CONFIG.ANY]: items1 },
  handler(socket) {
    socket = socket.socket;
    const url = socket.args.url;
    return (async (arg0, value) => {
      let v3;
      if (socket === 2) {
        socket = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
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
          let tmp4;
          socket = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              socket = 3;
              throw value;
            } else if (arg0 === 2) {
              socket = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              const obj6 = socket(dependencyMap[21]);
              const result = obj6.validatePostMessageTransport(socket.transport);
              const obj4 = { opened: false };
              const obj7 = socket(dependencyMap[15]);
              const tmp12 = socket;
              if (obj7.isSocketFrameVisible(socket)) {
                c1 = 1;
                socket = 1;
                const obj5 = {
                  value: closure_1_10.runExclusive(tmp12, () => {
                              function openExternalLink() {
                                return closure_1_12(...arguments);
                              }
                              return openExternalLink(v3, closure_1_1);
                            }, obj4),
                  done: false
                };
                return obj5;
              } else {
                tmp4 = obj4;
              }
            }
          } else if (arg0 === 1) {
            socket = 3;
            throw value;
          } else {
            tmp4 = value;
            if (arg0 === 2) {
              socket = 3;
              const obj = { value, done: true };
              return obj;
            }
          }
          socket = 3;
          const obj8 = { value: tmp4, done: true };
          return obj8;
        } catch (tmp6) {
          socket = 3;
          throw tmp6;
        }
      }
    })();
  }
};
items1 = [RPC_AUTHENTICATED_SCOPE, RPC_EMBEDDED_APP_SCOPE];
value[OPEN_EXTERNAL_LINK] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.OPEN_EXTERNAL_LINK, obj2);
let obj3 = {
  validation(arg0) {
    return createRpcJoiSchemaObjectDefault(arg0);
  },
  scope: { [RPC_SCOPE_CONFIG.ANY]: items2 },
  handler(socket) {
    socket = socket.socket;
    const obj = RPCHelpers;
    const result = obj.validatePostMessageTransport(socket.transport);
    const obj2 = RPCHelpers;
    if (set.has(obj2.validateApplication(socket.application))) {
      const tmpResult = socketFrameVisibility;
      const result1 = tmpResult.validateSocketFrameVisible(socket);
      const obj3 = { screen: metroImportDefault.CONNECTIONS };
      openUserSettings.openUserSettings(obj3);
    } else {
      const self = this;
      const self2 = this;
      const obj4 = { errorCode: metroRequire.UNAUTHORIZED_FOR_APPLICATION };
      const tmp7 = new RPCErrorDefault(obj4, "Command not available for this application");
      throw tmp7;
    }
  }
};
items2 = [RPC_AUTHENTICATED_SCOPE];
value[RPCCommands.NAVIGATE_TO_CONNECTIONS] = obj3;
const SHARE_LINK = RPCCommands.SHARE_LINK;
CONTEXT_MENU_ICON_NAMES = CONTEXT_MENU_ICON_NAMES_mod;
let obj4 = {
  scope: { [RPC_SCOPE_CONFIG.ANY]: items3 },
  handler(socket) {
    let applicationId;
    let customId;
    let linkId;
    let message;
    socket = socket.socket;
    ({ custom_id: importDefault, message: dependencyMap, link_id: _asyncToGenerator } = socket.args);
    let tmp = socket;
    let tmp2 = dependencyMap;
    let obj = socket(14341);
    let result = obj.validatePostMessageTransport(socket.transport);
    let obj2 = socket(14341);
    const validateApplicationResult = obj2.validateApplication(socket.application);
    let c4 = validateApplicationResult;
    if (null == validateApplicationResult) {
      const self5 = this;
      const self6 = this;
      const obj3 = { errorCode: constants.INVALID_COMMAND };
      const tmp17 = new RPCErrorDefault(obj3, "No application.");
      throw tmp17;
    } else {
      const tmpResult = tmp(2157);
      if (tmpResult.isEmbeddedApplication(socket.application)) {
        const tmpResult2 = tmp(16397);
        const result1 = tmpResult2.validateSocketFrameVisible(socket);
        const self3 = this;
        const self4 = this;
        const promise = new Promise((arg0) => {
          let obj2;
          let tmp2;
          let closure_0 = arg0;
          let tmp = openActivityShareLinkModal2;
          let obj = {
            applicationId,
            customId: importDefault,
            linkId: _asyncToGenerator,
            channelId: tmp2(obj2.tryValidateEmbeddedAppFrame(socket)),
            message: dependencyMap,
            onShare(didSendMessage, didCopyLink) {
              let tmp2 = didCopyLink;
              const tmp = closure_0;
              if (!didCopyLink) {
                tmp2 = didSendMessage;
              }
              const obj = { success: tmp2, didCopyLink, didSendMessage };
              tmp(obj);
            }
          };
          const openActivityShareLinkModal = tmp.openActivityShareLinkModal;
          tmp2 = getFrameChannelIdDefault;
          obj2 = validateEmbeddedAppFrame;
          const result = openActivityShareLinkModal(obj);
        });
        return promise;
      } else {
        const self = this;
        const self2 = this;
        const obj4 = { errorCode: constants.INVALID_COMMAND };
        const tmp8 = new RPCErrorDefault(obj4, "This application cannot access this API");
        throw tmp8;
      }
    }
  }
};
items3 = [RPC_AUTHENTICATED_SCOPE];
value[SHARE_LINK] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.SHARE_LINK, obj4);
let result = size.fileFinishedImporting("modules/rpc/server/commands/links.tsx");

export default value;
