// Module ID: 13794
// Function ID: 13795
// Name: closeFrame
// Dependencies: [5398, 13795, 5400, 13796, 7806, 2]
// Exports: default

// Module 13794 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5400 */;
import leaveFrame from "leaveFrame" /* 7806 */;
import closeFramePopoutDefault from "closeFramePopout" /* 13795 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 13796 */;
import FramesStore from "FramesStore" /* 5398 */;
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
