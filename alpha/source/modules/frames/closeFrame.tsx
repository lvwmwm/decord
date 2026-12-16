// Module ID: 13952
// Function ID: 13953
// Name: closeFrame
// Dependencies: [5500, 13953, 5502, 13954, 7921, 2]
// Exports: default

// Module 13952 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5502 */;
import leaveFrame from "leaveFrame" /* 7921 */;
import closeFramePopoutDefault from "closeFramePopout" /* 13953 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 13954 */;
import FramesStore from "FramesStore" /* 5500 */;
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
