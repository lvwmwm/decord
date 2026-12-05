// Module ID: 15669
// Function ID: 15670
// Name: completeStreamVolumeMovedTutorial
// Dependencies: [15668, 5032, 5218, 5019, 2]
// Exports: default

// Module 15669 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 5019 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5032 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5218 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 15668 */;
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
