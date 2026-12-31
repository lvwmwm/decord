// Module ID: 11077
// Function ID: 11078
// Name: conjureLiveReloadConnection
// Dependencies: [572, 8001, 2]
// Exports: sendLiveReload

// Module 11077 (conjureLiveReloadConnection)
import DispatcherDefault from "Dispatcher" /* 572 */;
import conjureProjectSockets from "conjureProjectSockets" /* 8001 */;
import size from "module_2" /* 2 */;

let obj = {
  live_reload(enabled, projectId) {
    let error;
    let step;
    projectId = projectId.projectId;
    const obj = { type: "CONJURE_LIVE_RELOAD_SET", projectId, enabled: enabled.enabled, error, phase: null, step, background: true === enabled.background };
    error = enabled.error;
    const dispatch = DispatcherDefault.dispatch;
    DispatcherDefault;
    if (error == null) {
      error = null;
    }
    ({ phase: obj.phase, step } = enabled);
    if (step == null) {
      step = null;
    }
    dispatch(obj);
  }
};
const result = size.fileFinishedImporting("modules/conjure/live_reload/conjureLiveReloadConnection.tsx");

export const liveReloadFrameHandlers = obj;
export function sendLiveReload(projectId, arg1) {
  const obj = conjureProjectSockets;
  const conjureSocket = obj.getConjureSocket(projectId);
  try {
    if (null == conjureSocket) {
      const _Error = Error;
      const self = this;
      const self2 = this;
      const error = new Error("Not connected");
      throw error;
    } else {
      conjureSocket.sendLiveReload(arg1);
      return true;
    }
  } catch (err) {
    return false;
  }
}
