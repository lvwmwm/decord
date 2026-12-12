// Module ID: 13867
// Function ID: 13868
// Name: closeFrame
// Dependencies: [5434, 13868, 5436, 13869, 7850, 2]
// Exports: default

// Module 13867 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5436 */;
import leaveFrame from "leaveFrame" /* 7850 */;
import closeFramePopoutDefault from "closeFramePopout" /* 13868 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 13869 */;
import FramesStore from "FramesStore" /* 5434 */;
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
