// Module ID: 11042
// Function ID: 11043
// Name: pinConjureApp
// Dependencies: [5, 8008, 5552, 8000, 6117, 1114, 4499, 7995, 11043, 11045, 2128, 11046, 11047, 11050, 7908, 5966, 2]
// Exports: openConjurePinnedAppNative, pinConjureApp

// Module 11042 (pinConjureApp)
import _modDef4499 from "module_4499" /* 4499 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6117 */;
import conjureLegacyPinnedApps from "conjureLegacyPinnedApps" /* 7995 */;
import ConjureRailActionCreators from "ConjureRailActionCreators" /* 8000 */;
import PinUprightIcon from "PinUprightIcon" /* 11043 */;
import conjurePinnedAppUnread from "conjurePinnedAppUnread" /* 11046 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 11047 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConjurePreviewSurfaceOrderStore from "ConjurePreviewSurfaceOrderStore" /* 8008 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let c2, c3, c5, c6, project;

function openConjureEditorScreen() {
  return obj(...arguments);
}
let obj = function _openConjureEditorScreen() {
  let paths;
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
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
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp;
            c2 = 1;
            c3 = 1;
            const obj4 = { value: require("asyncRequire")(paths[9], paths.paths), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          value.default(closure_0, { entryPoint: "app_channel" });
          c3 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp11) {
        c3 = 3;
        throw tmp11;
      }
    }
  });
  return obj(...arguments);
};
obj = function _openConjurePinnedAppNative() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_3;
    let obj13;
    let closure_0 = arg0;
    let closure_1 = value;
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
        let conjurePersonalBotDmChannelId;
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
            let closure_2 = tmp4;
            project = undefined;
            conjurePersonalBotDmChannelId = undefined;
            let order;
            let edit;
            if (closure_1 != null) {
              edit = closure_1.edit;
            }
            if (true !== edit) {
              project = project.getProject(tmp61);
              const obj7 = conjurePinnedAppUnread;
              conjurePersonalBotDmChannelId = obj7.getConjurePersonalBotDmChannelId(project);
              if (null == conjurePersonalBotDmChannelId) {
                c4 = 1;
                c5 = 4;
                c6 = 1;
                const obj4 = { value: obj13.loadConjurePreviewDm(closure_0), done: false };
                obj13 = ConjurePreviewActionCreators;
                return obj4;
              } else {
                order = closure_131_4.getOrder(closure_0);
                let openApp;
                if (closure_1 != null) {
                  openApp = closure_1.openApp;
                }
                let str = "frame";
                if (true !== openApp) {
                  let openBotChat;
                  if (closure_1 != null) {
                    openBotChat = closure_1.openBotChat;
                  }
                  let str2 = "bot";
                  if (true !== openBotChat) {
                    const obj8 = closure_131_0(closure_131_2[13]);
                    str2 = obj8.resolvePinnedProjectLandingMode(project, order);
                  }
                  str = str2;
                }
                if ("frame" === str) {
                  const obj9 = closure_131_0(closure_131_2[13]);
                  if (obj9.projectHasFrameSurface(project)) {
                    const obj11 = closure_131_0(closure_131_2[14]);
                    obj11.openDMAppChannel(conjurePersonalBotDmChannelId, { fromPinned: true });
                  }
                  const obj12 = closure_131_0(closure_131_2[15]);
                  obj12.transitionToChannel(conjurePersonalBotDmChannelId);
                }
                const obj10 = closure_131_0(closure_131_2[14]);
                obj10.closeDMAppChannel(conjurePersonalBotDmChannelId);
              }
            } else {
              c5 = 1;
              c6 = 1;
              const obj5 = { value: openConjureEditorScreen(closure_0), done: false };
              return obj5;
            }
          }
        } else if (1 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj6 = { value, done: true };
            return obj6;
          }
        } else if (2 === c5) {
          c4 = 0;
          c5 = 3;
          c6 = 1;
          const obj14 = { value: closure_131_6(closure_0), done: false };
          return obj14;
        } else if (3 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj15 = { value, done: true };
            return obj15;
          } else {
            c6 = 3;
            const obj16 = { value: undefined, done: true };
            return obj16;
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          conjurePersonalBotDmChannelId = value;
          c4 = 0;
        }
        c6 = 3;
        return { value: "JSON", done: null };
      } catch (tmp55) {
        if (0 === c4) {
          c6 = 3;
          throw tmp55;
        } else {
          c5 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
const result = size.fileFinishedImporting("modules/conjure/rail/native/pinConjureApp.tsx");

export function pinConjureApp(id, name) {
  let formatToPlainString;
  let obj5;
  let prop;
  obj = ConjureRailActionCreators;
  const pinConjureAppToRailResult = obj.pinConjureAppToRail(id);
  if ("unavailable" !== pinConjureAppToRailResult) {
    if ("limit_reached" !== pinConjureAppToRailResult) {
      if (null != name) {
        let formatToPlainStringResult;
        let tmp10;
        if (name.trim().length > 0) {
          const intl3 = tmp(1114).intl;
          const obj2 = { name };
          formatToPlainStringResult = intl3.formatToPlainString(_modDef4499.hGbAQf, obj2);
          tmp10 = importDefault;
        }
        const obj3 = { text: formatToPlainStringResult, icon: PinUprightIcon.PinUprightIcon };
        const open2 = tmp10(6117).open;
        tmp10(6117);
        open2("CONJURE_RAIL_APP_PINNED", obj3);
      }
      const intl2 = tmp(1114).intl;
      tmp10 = importDefault;
      formatToPlainStringResult = intl2.string(_modDef4499.hVSN9B);
    } else {
      const obj4 = { text: formatToPlainString(prop, obj5), variant: "critical" };
      const open = ToastActionCreatorsDefault.open;
      ToastActionCreatorsDefault;
      const intl = tmp(1114).intl;
      formatToPlainString = intl.formatToPlainString;
      obj5 = { limit: conjureLegacyPinnedApps.MAX_PINNED_CONJURE_APPS };
      prop = _modDef4499["+Z5gW5"];
      open("CONJURE_RAIL_APP_PIN_LIMIT", obj4);
    }
  }
}
export function openConjurePinnedAppNative() {
  return obj(...arguments);
}
export const unpinConjureApp = ConjureRailActionCreators.unpinConjureAppFromRail;
