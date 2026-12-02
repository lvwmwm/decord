// Module ID: 11574
// Function ID: 11575
// Name: closeFrame
// Dependencies: [6994, 11575, 5745, 11576, 7749, 2]
// Exports: default

// Module 11574 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5745 */;
import leaveFrame from "leaveFrame" /* 7749 */;
import closeFramePopoutDefault from "closeFramePopout" /* 11575 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 11576 */;
import FramesStore from "FramesStore" /* 6994 */;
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
