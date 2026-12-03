// Module ID: 9817
// Function ID: 9818
// Name: useSelectedParticipant
// Dependencies: [5348, 504, 2]
// Exports: default

// Module 9817 (useSelectedParticipant)
import ChannelRTCStore from "ChannelRTCStore" /* 5348 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/video_calls/useSelectedParticipant.tsx");

export default function useSelectedParticipant(arg0) {
  let id;
  _require = arg0;
  const items = [ChannelRTCStore];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => ChannelRTCStore.getSelectedParticipant(id.id));
};
