// Module ID: 15726
// Function ID: 15727
// Name: completeStreamVolumeMovedTutorial
// Dependencies: [15725, 5034, 5220, 5021, 2]
// Exports: default

// Module 15726 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 5021 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5034 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5220 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 15725 */;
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
