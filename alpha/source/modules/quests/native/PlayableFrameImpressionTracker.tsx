// Module ID: 19776
// Function ID: 19777
// Name: PlayableFrameImpressionTracker
// Dependencies: [19, 17133, 21, 504, 14531, 6076, 6072, 2]
// Exports: default

// Module 19776 (PlayableFrameImpressionTracker)
import Fragment from "Fragment" /* 21 */;
import react from "react" /* 19 */;
import PlayableStore from "PlayableStore" /* 17133 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/quests/native/PlayableFrameImpressionTracker.tsx");

export default function PlayableFrameImpressionTracker(frameId) {
  let visible;
  frameId = frameId.frameId;
  ({ children: dependencyMap, visible } = frameId);
  if (visible === undefined) {
    visible = true;
  }
  const items = [PlayableStore];
  const items1 = [frameId];
  const obj = frameId(504);
  const stateFromStores = obj.useStateFromStores(items, () => PlayableStore.getPlayableForFrame(frameId), items1);
  let tmp4 = null;
  if (null != stateFromStores) {
    const QuestContentImpressionTrackerNative = tmp(14531).QuestContentImpressionTrackerNative;
    tmp4 = <QuestContentImpressionTrackerNative adContentId={stateFromStores.id} adCreativeType={frameId(6076).AdCreativeType.PLAYABLE} questContent={frameId(6072).QuestContent.PLAYABLE_SHEET_MOBILE} sourceQuestContent={frameId(6072).QuestContent.QUEST_BAR_MOBILE} overrideVisibility={visible}>{function children() {
      return dependencyMap;
    }}</QuestContentImpressionTrackerNative>;
  }
  return tmp4;
};
