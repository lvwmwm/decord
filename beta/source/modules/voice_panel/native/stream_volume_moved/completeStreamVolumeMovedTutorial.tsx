// Module ID: 15014
// Function ID: 15015
// Name: completeStreamVolumeMovedTutorial
// Dependencies: [15013, 4947, 5133, 4934, 2]
// Exports: default

// Module 15014 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 4934 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 4947 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5133 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 15013 */;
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
