// Module ID: 14274
// Function ID: 14275
// Name: closeFrame
// Dependencies: [5577, 14275, 5579, 14276, 8021, 2]
// Exports: default

// Module 14274 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5579 */;
import leaveFrame from "leaveFrame" /* 8021 */;
import closeFramePopoutDefault from "closeFramePopout" /* 14275 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 14276 */;
import FramesStore from "FramesStore" /* 5577 */;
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
