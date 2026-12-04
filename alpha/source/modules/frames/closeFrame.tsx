// Module ID: 13656
// Function ID: 13657
// Name: closeFrame
// Dependencies: [5413, 13657, 5415, 13658, 7813, 2]
// Exports: default

// Module 13656 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5415 */;
import leaveFrame from "leaveFrame" /* 7813 */;
import closeFramePopoutDefault from "closeFramePopout" /* 13657 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 13658 */;
import FramesStore from "FramesStore" /* 5413 */;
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
