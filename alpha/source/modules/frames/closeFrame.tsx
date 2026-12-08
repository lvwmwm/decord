// Module ID: 13770
// Function ID: 13771
// Name: closeFrame
// Dependencies: [5384, 13771, 5386, 13772, 7789, 2]
// Exports: default

// Module 13770 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5386 */;
import leaveFrame from "leaveFrame" /* 7789 */;
import closeFramePopoutDefault from "closeFramePopout" /* 13771 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 13772 */;
import FramesStore from "FramesStore" /* 5384 */;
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
