// Module ID: 15528
// Function ID: 15529
// Name: completeStreamVolumeMovedTutorial
// Dependencies: [15527, 5000, 5186, 4987, 2]
// Exports: default

// Module 15528 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 4987 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5000 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5186 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 15527 */;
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
