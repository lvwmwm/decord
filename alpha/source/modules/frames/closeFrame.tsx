// Module ID: 14043
// Function ID: 14044
// Name: closeFrame
// Dependencies: [5508, 14044, 5510, 14045, 7951, 2]
// Exports: default

// Module 14043 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5510 */;
import leaveFrame from "leaveFrame" /* 7951 */;
import closeFramePopoutDefault from "closeFramePopout" /* 14044 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 14045 */;
import FramesStore from "FramesStore" /* 5508 */;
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
