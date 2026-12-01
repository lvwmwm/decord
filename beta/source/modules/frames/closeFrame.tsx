// Module ID: 11517
// Function ID: 11518
// Name: closeFrame
// Dependencies: [6937, 11518, 5688, 11519, 7692, 2]
// Exports: default

// Module 11517 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5688 */;
import leaveFrame from "leaveFrame" /* 7692 */;
import closeFramePopoutDefault from "closeFramePopout" /* 11518 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 11519 */;
import FramesStore from "FramesStore" /* 6937 */;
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
