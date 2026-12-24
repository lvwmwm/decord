// Module ID: 15111
// Function ID: 15112
// Name: useSelectedActiveStream
// Dependencies: [5578, 5986, 504, 2]
// Exports: default

// Module 15111 (useSelectedActiveStream)
import ChannelRTCStore from "ChannelRTCStore" /* 5578 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5986 */;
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
