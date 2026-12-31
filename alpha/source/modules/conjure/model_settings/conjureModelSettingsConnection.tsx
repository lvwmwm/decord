// Module ID: 11333
// Function ID: 11334
// Name: conjureModelSettingsConnection
// Dependencies: [572, 8001, 2]
// Exports: sendModelSettings

// Module 11333 (conjureModelSettingsConnection)
import DispatcherDefault from "Dispatcher" /* 572 */;
import conjureProjectSockets from "conjureProjectSockets" /* 8001 */;
import size from "module_2" /* 2 */;

let obj = {
  model_settings(tierSettings, projectId) {
    projectId = projectId.projectId;
    const obj = DispatcherDefault;
    const obj2 = { type: "CONJURE_MODEL_SETTINGS_SET", projectId, tierSettings: tierSettings.tier_settings, tiers: tierSettings.tiers, choices: tierSettings.choices };
    obj.dispatch(obj2);
  }
};
const result = size.fileFinishedImporting("modules/conjure/model_settings/conjureModelSettingsConnection.tsx");

export const modelSettingsFrameHandlers = obj;
export function sendModelSettings(projectId, arg1) {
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
      conjureSocket.sendModelSettings(arg1);
    }
  } catch (err) {
  }
}
