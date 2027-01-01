// Module ID: 15736
// Function ID: 15737
// Name: conjurePreviewPresenceConnection
// Dependencies: [572, 8002, 2]
// Exports: sendConjurePreviewActivity

// Module 15736 (conjurePreviewPresenceConnection)
import DispatcherDefault from "Dispatcher" /* 572 */;
import conjureProjectSockets from "conjureProjectSockets" /* 8002 */;
import size from "module_2" /* 2 */;

let obj = {
  preview_activities(arg0, projectId) {
    let entries;
    projectId = projectId.projectId;
    const obj = { type: "CONJURE_PREVIEW_ACTIVITIES_SET", projectId, entries: entries.map((userId) => ({ userId: userId.user_id, activity: userId.activity })) };
    entries = arg0.entries;
    const dispatch = DispatcherDefault.dispatch;
    DispatcherDefault;
    dispatch(obj);
  }
};
const result = size.fileFinishedImporting("modules/conjure/presence/conjurePreviewPresenceConnection.tsx");

export const previewPresenceFrameHandlers = obj;
export function sendConjurePreviewActivity(projectId, stateFromStores1) {
  const obj = conjureProjectSockets;
  const conjureSocket = obj.getConjureSocket(projectId);
  const sendPreviewActivityResult = null != conjureSocket && conjureSocket.sendPreviewActivity(stateFromStores1);
  return sendPreviewActivityResult;
}
