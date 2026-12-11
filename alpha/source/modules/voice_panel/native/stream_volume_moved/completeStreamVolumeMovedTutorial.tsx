// Module ID: 15809
// Function ID: 15810
// Name: completeStreamVolumeMovedTutorial
// Dependencies: [15808, 5084, 5269, 5070, 2]
// Exports: default

// Module 15809 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 5070 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5084 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5269 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 15808 */;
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
