// Module ID: 15947
// Function ID: 15948
// Name: completeStreamVolumeMovedTutorial
// Dependencies: [15946, 5159, 5341, 5146, 2]
// Exports: default

// Module 15947 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 5146 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5159 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5341 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 15946 */;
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
