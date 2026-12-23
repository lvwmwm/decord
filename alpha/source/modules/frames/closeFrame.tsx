// Module ID: 14276
// Function ID: 14277
// Name: closeFrame
// Dependencies: [5579, 14277, 5581, 14278, 8023, 2]
// Exports: default

// Module 14276 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import leaveFrame from "leaveFrame" /* 8023 */;
import closeFramePopoutDefault from "closeFramePopout" /* 14277 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 14278 */;
import FramesStore from "FramesStore" /* 5579 */;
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
