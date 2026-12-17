// Module ID: 14020
// Function ID: 14021
// Name: closeFrame
// Dependencies: [5506, 14021, 5508, 14022, 7937, 2]
// Exports: default

// Module 14020 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5508 */;
import leaveFrame from "leaveFrame" /* 7937 */;
import closeFramePopoutDefault from "closeFramePopout" /* 14021 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 14022 */;
import FramesStore from "FramesStore" /* 5506 */;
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
