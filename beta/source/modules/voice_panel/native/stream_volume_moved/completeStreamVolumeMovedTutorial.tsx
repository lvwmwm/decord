// Module ID: 14957
// Function ID: 14958
// Name: completeStreamVolumeMovedTutorial
// Dependencies: [14956, 4890, 5076, 4877, 2]
// Exports: default

// Module 14957 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 4877 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 4890 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5076 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 14956 */;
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
