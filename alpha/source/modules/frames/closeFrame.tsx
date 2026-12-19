// Module ID: 14111
// Function ID: 14112
// Name: closeFrame
// Dependencies: [5480, 14112, 5482, 14113, 7923, 2]
// Exports: default

// Module 14111 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5482 */;
import leaveFrame from "leaveFrame" /* 7923 */;
import closeFramePopoutDefault from "closeFramePopout" /* 14112 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 14113 */;
import FramesStore from "FramesStore" /* 5480 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/closeFrame.tsx");

export default function closeFrame(arg0) {
  const frame = FramesStore.getFrame(arg0);
  if (null != frame) {
    closeFramePopoutDefault(frame.id);
    if (frame.surface.type !== EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL) {
      const tmp7Result = leaveFrame;
      tmp7Result.leaveFrame(frame.id);
    } else {
      const tmp7Result2 = VoiceChannelAppActionCreators;
      tmp7Result2.closeVoiceChannelApp(frame.surface.channelId);
    }
  }
};
