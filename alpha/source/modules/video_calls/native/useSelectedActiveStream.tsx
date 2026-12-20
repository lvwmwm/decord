// Module ID: 14937
// Function ID: 14938
// Name: useSelectedActiveStream
// Dependencies: [5479, 5888, 504, 2]
// Exports: default

// Module 14937 (useSelectedActiveStream)
import ChannelRTCStore from "ChannelRTCStore" /* 5479 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5888 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/video_calls/native/useSelectedActiveStream.tsx");

export default function useSelectedActiveStream(arg0) {
  let id;
  _require = arg0;
  const items = [ChannelRTCStore, ApplicationStreamingStore];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    const selectedParticipantId = ChannelRTCStore.getSelectedParticipantId(id.id);
    let activeStreamForStreamKey = null;
    if (null != selectedParticipantId) {
      activeStreamForStreamKey = ApplicationStreamingStore.getActiveStreamForStreamKey(selectedParticipantId);
    }
    return activeStreamForStreamKey;
  });
};
