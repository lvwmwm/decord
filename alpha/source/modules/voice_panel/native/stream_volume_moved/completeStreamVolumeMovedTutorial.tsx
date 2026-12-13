// Module ID: 15854
// Function ID: 15855
// Name: completeStreamVolumeMovedTutorial
// Dependencies: [15853, 5090, 5275, 5076, 2]
// Exports: default

// Module 15854 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 5076 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5090 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5275 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 15853 */;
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
