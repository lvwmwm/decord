// Module ID: 13834
// Function ID: 13835
// Name: closeFrame
// Dependencies: [5432, 13835, 5434, 13836, 7840, 2]
// Exports: default

// Module 13834 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5434 */;
import leaveFrame from "leaveFrame" /* 7840 */;
import closeFramePopoutDefault from "closeFramePopout" /* 13835 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 13836 */;
import FramesStore from "FramesStore" /* 5432 */;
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
