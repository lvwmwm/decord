// Module ID: 15536
// Function ID: 15537
// Name: isRearchVoiceEndpoint
// Dependencies: [2]
// Exports: isRearchVoiceEndpoint

// Module 15536 (isRearchVoiceEndpoint)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/stream_drawing/isRearchVoiceEndpoint.tsx");

export function isRearchVoiceEndpoint(endpoint) {
  if (null == endpoint) {
    return false;
  } else {
    try {
      const _URL = URL;
      const self = this;
      const self2 = this;
      const uRL = new URL(endpoint);
      const str = uRL.hostname;
      return "enam" === str.split(".")[0];
    } catch (err) {
      return false;
    }
  }
}
