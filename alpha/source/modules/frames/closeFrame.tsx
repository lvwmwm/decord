// Module ID: 12304
// Function ID: 12305
// Name: closeFrame
// Dependencies: [5579, 12305, 5581, 12300, 8039, 2]
// Exports: default

// Module 12304 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import leaveFrame from "leaveFrame" /* 8039 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 12300 */;
import closeFramePopoutDefault from "closeFramePopout" /* 12305 */;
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
