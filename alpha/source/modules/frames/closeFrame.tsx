// Module ID: 14112
// Function ID: 14113
// Name: closeFrame
// Dependencies: [5480, 14113, 5482, 14114, 7923, 2]
// Exports: default

// Module 14112 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5482 */;
import leaveFrame from "leaveFrame" /* 7923 */;
import closeFramePopoutDefault from "closeFramePopout" /* 14113 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 14114 */;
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
