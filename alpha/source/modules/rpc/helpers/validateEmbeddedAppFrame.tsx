// Module ID: 16856
// Function ID: 16857
// Name: validateEmbeddedAppFrame
// Dependencies: [15552, 1071, 7955, 5581, 8002, 16857, 11221, 14759, 2160, 7962, 7956, 2]
// Exports: tryValidateEmbeddedAppFrame, validateEmbeddedAppFeedbackFrame, validateEmbeddedAppFrameOnAnySurface

// Module 16856 (validateEmbeddedAppFrame)
import Constants from "Constants" /* 1071 */;
import EmbeddedSurfaceUtils from "EmbeddedSurfaceUtils" /* 2160 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import getSocketFrameDefault from "getSocketFrame" /* 7955 */;
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7956 */;
import RPCErrorDefault from "RPCError" /* 7962 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 8002 */;
import RPCHelpers from "RPCHelpers" /* 14759 */;
import isShareSurfaceDefault from "isShareSurface" /* 16857 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15552 */;
import size from "module_2" /* 2 */;

function validateEmbeddedAppFrame(socket) {
  return validateFrame(socket, { anySurface: false, allowConjureMain: false });
}
function validateFrame(transport, arg1) {
  let allowConjureMain;
  let anySurface;
  let tmp18;
  ({ anySurface, allowConjureMain } = arg1);
  const obj = RPCHelpers;
  const result = obj.validatePostMessageTransport(transport.transport);
  const obj2 = RPCHelpers;
  obj2.validateApplication(transport.application);
  const obj3 = EmbeddedSurfaceUtils;
  if (obj3.isEmbeddedApplication(transport.application)) {
    if (isPostMessageSocketDefault(transport)) {
      let tmp16;
      const tmp14 = getSocketFrameDefault(transport);
      if (anySurface) {
        let tmp21 = null;
        if (null != tmp14) {
          tmp21 = null;
          if (tmp14.applicationId === transport.application.id) {
            tmp21 = tmp14;
          }
        }
        tmp16 = tmp21;
      } else {
        tmp16 = null;
        if (null != tmp14) {
          tmp16 = null;
          if (tmp14.applicationId === transport.application.id) {
            const type = tmp14.surface.type;
            const tmp17 = tmp14.applicationId === ConjureBuilderPreviewStore.getBuilderPreviewApplicationId() || tmp14.data.runsInBackground;
            if (EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL !== type) {
              if (EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL !== type) {
                tmp16 = tmp14;
                if (EmbeddedSurfaceType.EmbeddedSurfaceType.OVERLAY !== type) {
                  if (EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN === type) {
                    if (allowConjureMain) {
                      if (!isShareSurfaceDefault(tmp14.surface)) {
                        tmp16 = tmp18;
                      }
                      tmp18 = tmp14;
                    }
                    tmp18 = null;
                  } else {
                    tmp16 = null;
                    if (EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO !== type) {
                      tmp16 = null;
                      if (EmbeddedSurfaceType.EmbeddedSurfaceType.INTERACTION_MODAL !== type) {
                        const surface = tmp14.surface;
                        tmp16 = null;
                      }
                    }
                  }
                }
              }
            }
            let tmp19 = tmp14;
            if (tmp14.surface.channelId === conjurePreviewSurface.CONJURE_UNKNOWN_CHANNEL) {
              let tmp20 = null;
              if (tmp17) {
                tmp20 = tmp14;
              }
              tmp19 = tmp20;
            }
            tmp16 = tmp19;
          }
        }
      }
      if (null == tmp16) {
        const self5 = this;
        const self6 = this;
        const obj4 = { errorCode: RPCErrors.UNAUTHORIZED_FOR_APPLICATION };
        const tmp24 = new RPCErrorDefault(obj4, "Command not available for this application");
        throw tmp24;
      } else {
        return { frame: tmp16, iframeId: transport.source.iframeId };
      }
    } else {
      const self3 = this;
      const self4 = this;
      const obj6 = { errorCode: RPCErrors.INVALID_COMMAND };
      const tmp12 = new RPCErrorDefault(obj6, "command requires an embedded app frame");
      throw tmp12;
    }
  } else {
    const self = this;
    const self2 = this;
    const obj7 = { errorCode: RPCErrors.UNAUTHORIZED_FOR_APPLICATION };
    const tmp8 = new RPCErrorDefault(obj7, "This application cannot access this API");
    throw tmp8;
  }
}
const RPCErrors = Constants.RPCErrors;
let result = size.fileFinishedImporting("modules/rpc/helpers/validateEmbeddedAppFrame.tsx");

export default validateEmbeddedAppFrame;
export function validateEmbeddedAppFeedbackFrame(socket) {
  return validateFrame(socket, { anySurface: false, allowConjureMain: true });
}
export function validateEmbeddedAppFrameOnAnySurface(socket) {
  return validateFrame(socket, { anySurface: true, allowConjureMain: false });
}
export function tryValidateEmbeddedAppFrame(socket) {
  try {
    return validateEmbeddedAppFrame(socket);
  } catch (tmp3) {
    if (tmp3 instanceof RPCErrorDefault) {
      return null;
    } else {
      throw tmp3;
    }
  }
}
