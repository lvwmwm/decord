// Module ID: 16112
// Function ID: 16113
// Name: completeStreamVolumeMovedTutorial
// Dependencies: [16111, 5176, 7858, 5163, 2]
// Exports: default

// Module 16112 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 5163 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5176 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 7858 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 16111 */;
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
