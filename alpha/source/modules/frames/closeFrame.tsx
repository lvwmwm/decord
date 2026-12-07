// Module ID: 13760
// Function ID: 13761
// Name: closeFrame
// Dependencies: [5381, 13761, 5383, 13762, 7785, 2]
// Exports: default

// Module 13760 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5383 */;
import leaveFrame from "leaveFrame" /* 7785 */;
import closeFramePopoutDefault from "closeFramePopout" /* 13761 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 13762 */;
import FramesStore from "FramesStore" /* 5381 */;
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
