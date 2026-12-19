// Module ID: 20634
// Function ID: 20635
// Name: InteractionModalManager
// Dependencies: [5, 8508, 1071, 20635, 2127, 1259, 20636, 16828, 5482, 20639, 7687, 2]

// Module 20634 (InteractionModalManager)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import isPostMessageDisconnectDefault from "isPostMessageDisconnect" /* 16828 */;
import openInteractionIframeModalDefault from "openInteractionIframeModal" /* 20636 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import InteractionStore from "InteractionStore" /* 8508 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7687 */;
import size from "module_2" /* 2 */;

let closure_1, closure_2, iFrameModal;

let obj = function _handleInteractionModalCreate() {
  let paths;
  obj = _asyncToGenerator(async (arg0) => {
    const application = arg0;
    let c3 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp4;
              closure_1 = tmp;
              c3 = 1;
              c4 = 1;
              const obj4 = { value: require("asyncRequire")(paths[3], paths.paths), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            return { value, done: true };
          } else {
            value.openInteractionModal(application);
            const obj6 = { type: "interaction_modal", application_id: application.application.id };
            obj = closure_130_1(closure_130_2[5]);
            obj.track(closure_130_5.OPEN_MODAL, obj6);
            c4 = 3;
            return { value: "JSON", done: "+95" };
          }
        } catch (tmp19) {
          c4 = 3;
          throw tmp19;
        }
      }
    })();
  });
  return obj(...arguments);
};
const AnalyticEvents = Constants.AnalyticEvents;
const interaction_iframe_modal = "interaction_iframe_modal";
class InteractionModalManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.iframeModalOpenTimeMs = undefined;
    applyArgumentsResult.actions = {
      INTERACTION_MODAL_CREATE(arg0) {
        function handleInteractionModalCreate() {
          return closure_1_7(...arguments);
        }
        !handleInteractionModalCreate(arg0);
      },
      INTERACTION_IFRAME_MODAL_CREATE(application) {
        require.iframeModalOpenTimeMs = Date.now();
        openInteractionIframeModalDefault(application);
        obj = AnalyticsUtilsDefault;
        const obj2 = { type: interaction_iframe_modal, application_id: application.application.id };
        obj.track(AnalyticEvents.OPEN_MODAL, obj2);
      },
      INTERACTION_IFRAME_MODAL_CLOSE(applicationId) {
        const iframeModalOpenTimeMs = require.iframeModalOpenTimeMs;
        let diff;
        const tmp = require;
        if (null != iframeModalOpenTimeMs) {
          const _Date = Date;
          diff = Date.now() - iframeModalOpenTimeMs;
        }
        obj = AnalyticsUtilsDefault;
        const obj2 = { type: interaction_iframe_modal, application_id: applicationId.applicationId, duration_open_ms: diff };
        obj.track(AnalyticEvents.MODAL_DISMISSED, obj2);
        tmp.iframeModalOpenTimeMs = undefined;
      },
      RPC_APP_DISCONNECTED(reason) {
        iFrameModal = iFrameModal.getIFrameModal();
        if (null != reason.reason) {
          if (null != iFrameModal) {
            const tmp6 = importDefault;
            if (isPostMessageDisconnectDefault(reason)) {
              const context = reason.context;
              let tmp3 = context.surface.type === require("EmbeddedSurfaceType").EmbeddedSurfaceType.INTERACTION_MODAL;
              if (tmp3) {
                const launch = context.launch;
                let interactionId;
                if (launch != null) {
                  interactionId = launch.interactionId;
                }
                tmp3 = interactionId === iFrameModal.interactionId;
              }
              if (tmp3) {
                tmp6(dependencyMap[9])(iFrameModal.applicationId, iFrameModal.modalKey);
              }
            }
          }
        }
      }
    };
    return applyArgumentsResult;
  }
}
const interactionModalManager = new InteractionModalManager();
const result = size.fileFinishedImporting("modules/interaction_components/InteractionModalManager.tsx");

export default interactionModalManager;
export const INTERACTION_IFRAME_MODAL_ANALYTICS_TYPE = "interaction_iframe_modal";
