// Module ID: 20454
// Function ID: 20455
// Name: AVErrorStreamSoundshareFailed
// Dependencies: [6871, 8464, 1071, 6093, 20446, 6874, 2]

// Module 20454 (AVErrorStreamSoundshareFailed)
import Constants from "Constants" /* 1071 */;
import AVError from "AVError" /* 6093 */;
import StreamKeyUtils from "StreamKeyUtils" /* 6874 */;
import AVErrorContext from "AVErrorContext" /* 20446 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 6871 */;
import HookErrorStore from "HookErrorStore" /* 8464 */;
import size from "module_2" /* 2 */;

const MediaEngineHookTypes = Constants.MediaEngineHookTypes;
let obj = {
  getActiveErrors() {
    const currentUserActiveStream = ApplicationStreamingStore.getCurrentUserActiveStream();
    let tmp2;
    if (null != currentUserActiveStream) {
      if (null != HookErrorStore.getHookError(MediaEngineHookTypes.SOUND)) {
        const obj = { type: AVError.AVError.STREAM_SOUNDSHARE_FAILED };
        const getStreamErrorContext = AVErrorContext.getStreamErrorContext;
        AVErrorContext;
        const obj2 = StreamKeyUtils;
        const merged = Object.assign(getStreamErrorContext(obj2.encodeStreamKey(currentUserActiveStream)));
        const items = [obj];
        tmp2 = items;
      }
    }
    return tmp2;
  },
  makeErrorContextKey(streamKey) {
    return "" + streamKey.streamKey + ":" + streamKey.mediaSessionId;
  }
};
const result = size.fileFinishedImporting("modules/errors/av_errors/definitions/AVErrorStreamSoundshareFailed.tsx");

export const AVErrorStreamSoundshareFailedDefinition = obj;
