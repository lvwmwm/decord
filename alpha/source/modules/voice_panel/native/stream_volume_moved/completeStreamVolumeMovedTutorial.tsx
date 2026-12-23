// Module ID: 16303
// Function ID: 16304
// Name: completeStreamVolumeMovedTutorial
// Dependencies: [16302, 5245, 7930, 5234, 2]
// Exports: default

// Module 16303 (completeStreamVolumeMovedTutorial)
import dismissible_content from "dismissible_content" /* 5234 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5245 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 7930 */;
import StreamVolumeMovedStore from "StreamVolumeMovedStore" /* 16302 */;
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
