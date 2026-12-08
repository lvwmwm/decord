// Module ID: 15738
// Function ID: 15739
// Name: completeStreamVolumeMovedTutorial
// Dependencies: [15737, 5035, 5221, 5021, 2]
// Exports: default

// Module 15738 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 5021 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5035 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5221 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 15737 */;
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
