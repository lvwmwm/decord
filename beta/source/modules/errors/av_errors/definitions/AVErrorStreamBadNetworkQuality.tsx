// Module ID: 20453
// Function ID: 20454
// Name: AVErrorStreamBadNetworkQuality
// Dependencies: [8462, 1071, 6093, 20446, 1256, 2]

// Module 20453 (AVErrorStreamBadNetworkQuality)
import Constants from "Constants" /* 1071 */;
import GlobalUtils from "GlobalUtils" /* 1256 */;
import AVError from "AVError" /* 6093 */;
import AVErrorContext from "AVErrorContext" /* 20446 */;
import StreamRTCConnectionStore from "StreamRTCConnectionStore" /* 8462 */;
import size from "module_2" /* 2 */;

const RTCConnectionQuality = Constants.RTCConnectionQuality;
let obj = {
  getActiveErrors() {
    let quality;
    const allActiveStreamKeys = StreamRTCConnectionStore.getAllActiveStreamKeys();
    const mapped = allActiveStreamKeys.map((item) => {
      let tmp = null;
      if (quality.getQuality(item) === constants.BAD) {
        const obj = { type: AVError.AVError.STREAM_BAD_NETWORK_QUALITY };
        const obj2 = AVErrorContext;
        const merged = Object.assign(obj2.getStreamErrorContext(item));
        tmp = obj;
      }
      return tmp;
    });
    return mapped.filter(GlobalUtils.isNotNullish);
  },
  makeErrorContextKey(streamKey) {
    return "" + streamKey.streamKey + ":" + streamKey.mediaSessionId;
  }
};
const result = size.fileFinishedImporting("modules/errors/av_errors/definitions/AVErrorStreamBadNetworkQuality.tsx");

export const AVErrorStreamBadNetworkQualityDefinition = obj;
