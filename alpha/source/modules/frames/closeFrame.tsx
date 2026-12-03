// Module ID: 13590
// Function ID: 13591
// Name: closeFrame
// Dependencies: [5349, 13591, 5351, 13592, 7748, 2]
// Exports: default

// Module 13590 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5351 */;
import leaveFrame from "leaveFrame" /* 7748 */;
import closeFramePopoutDefault from "closeFramePopout" /* 13591 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 13592 */;
import FramesStore from "FramesStore" /* 5349 */;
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
