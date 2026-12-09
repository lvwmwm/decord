// Module ID: 13762
// Function ID: 13763
// Name: closeFrame
// Dependencies: [5383, 13763, 5385, 13764, 7787, 2]
// Exports: default

// Module 13762 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5385 */;
import leaveFrame from "leaveFrame" /* 7787 */;
import closeFramePopoutDefault from "closeFramePopout" /* 13763 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 13764 */;
import FramesStore from "FramesStore" /* 5383 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/closeFrame.tsx");

export default function closeFrame(frameId) {
  const frame = FramesStore.getFrame(frameId);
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
