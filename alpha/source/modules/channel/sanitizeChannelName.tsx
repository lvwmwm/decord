// Module ID: 9098
// Function ID: 9099
// Name: sanitizeChannelName
// Dependencies: [1092, 9099, 5796, 2]
// Exports: default

// Module 9098 (sanitizeChannelName)
import ChannelTypes from "ChannelTypes" /* 1092 */;
import sanitizeGuildTextChannelNameDefault from "sanitizeGuildTextChannelName" /* 5796 */;
import sanitizeThreadNameDefault from "sanitizeThreadName" /* 9099 */;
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
