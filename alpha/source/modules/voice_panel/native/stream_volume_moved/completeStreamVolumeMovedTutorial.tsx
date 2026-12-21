// Module ID: 16177
// Function ID: 16178
// Name: completeStreamVolumeMovedTutorial
// Dependencies: [16176, 5146, 7830, 5135, 2]
// Exports: default

// Module 16177 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 5135 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5146 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 7830 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 16176 */;
import size from "module_2" /* 2 */;

const hideStreamVolumeCoachmark = StreamVolumeMovedStore.hideStreamVolumeCoachmark;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
let result = size.fileFinishedImporting("modules/voice_panel/native/stream_volume_moved/completeStreamVolumeMovedTutorial.tsx");

export default function completeStreamVolumeMovedTutorial() {
  hideStreamVolumeCoachmark();
  const obj = DismissibleContentUnsafeUtils;
  const obj2 = { dismissAction: ContentDismissActionType.INDIRECT_ACTION };
  const result = obj.UNSAFE_markDismissibleContentAsDismissed(dismissible_content.DismissibleContent.VOICE_PANEL_STREAM_VOLUME_MOVED_NOTICE, obj2);
};
