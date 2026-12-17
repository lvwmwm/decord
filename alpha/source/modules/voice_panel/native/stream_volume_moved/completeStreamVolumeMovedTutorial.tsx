// Module ID: 15988
// Function ID: 15989
// Name: completeStreamVolumeMovedTutorial
// Dependencies: [15987, 5164, 5346, 5151, 2]
// Exports: default

// Module 15988 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 5151 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5164 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5346 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 15987 */;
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
