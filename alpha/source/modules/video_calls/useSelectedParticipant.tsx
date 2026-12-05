// Module ID: 9881
// Function ID: 9882
// Name: useSelectedParticipant
// Dependencies: [5412, 504, 2]
// Exports: default

// Module 9881 (useSelectedParticipant)
import ChannelRTCStore from "ChannelRTCStore" /* 5412 */;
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
