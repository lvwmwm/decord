// Module ID: 10119
// Function ID: 10120
// Name: useSelectedParticipant
// Dependencies: [5576, 504, 2]
// Exports: default

// Module 10119 (useSelectedParticipant)
import ChannelRTCStore from "ChannelRTCStore" /* 5576 */;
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
