// Module ID: 13851
// Function ID: 13852
// Name: closeFrame
// Dependencies: [5436, 13852, 5438, 13853, 7845, 2]
// Exports: default

// Module 13851 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5438 */;
import leaveFrame from "leaveFrame" /* 7845 */;
import closeFramePopoutDefault from "closeFramePopout" /* 13852 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 13853 */;
import FramesStore from "FramesStore" /* 5436 */;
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
