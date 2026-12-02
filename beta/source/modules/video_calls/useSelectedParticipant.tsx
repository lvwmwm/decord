// Module ID: 10070
// Function ID: 10071
// Name: useSelectedParticipant
// Dependencies: [6991, 504, 2]
// Exports: default

// Module 10070 (useSelectedParticipant)
import ChannelRTCStore from "ChannelRTCStore" /* 6991 */;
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
