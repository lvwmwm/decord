// Module ID: 8591
// Function ID: 8592
// Name: sanitizeChannelName
// Dependencies: [1092, 8592, 6866, 2]
// Exports: default

// Module 8591 (sanitizeChannelName)
import ChannelTypes from "ChannelTypes" /* 1092 */;
import sanitizeGuildTextChannelNameDefault from "sanitizeGuildTextChannelName" /* 6866 */;
import sanitizeThreadNameDefault from "sanitizeThreadName" /* 8592 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/sanitizeChannelName.tsx");

export default function sanitizeChannelName(arg0, arg1) {
  let tmp3;
  const THREADS = ChannelTypes.ChannelTypesSets.THREADS;
  if (THREADS.has(arg1)) {
    tmp3 = sanitizeThreadNameDefault(arg0, false);
  } else {
    const LIMITED_CHANNEL_NAME = ChannelTypes.ChannelTypesSets.LIMITED_CHANNEL_NAME;
    tmp3 = arg0;
    if (LIMITED_CHANNEL_NAME.has(arg1)) {
      tmp3 = sanitizeGuildTextChannelNameDefault(arg0);
    }
  }
  return tmp3;
};
