// Module ID: 19894
// Function ID: 19895
// Name: PlayableFrameImpressionTracker
// Dependencies: [19, 16981, 21, 504, 14390, 6085, 6081, 2]
// Exports: default

// Module 19894 (PlayableFrameImpressionTracker)
import Fragment from "Fragment" /* 21 */;
import react from "react" /* 19 */;
import PlayableStore from "PlayableStore" /* 16981 */;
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
    const QuestContentImpressionTrackerNative = tmp(14390).QuestContentImpressionTrackerNative;
    tmp4 = <QuestContentImpressionTrackerNative adContentId={stateFromStores.id} adCreativeType={frameId(6085).AdCreativeType.PLAYABLE} questContent={frameId(6081).QuestContent.PLAYABLE_SHEET_MOBILE} sourceQuestContent={frameId(6081).QuestContent.QUEST_BAR_MOBILE} overrideVisibility={visible}>{function children() {
      return dependencyMap;
    }}</QuestContentImpressionTrackerNative>;
  }
  return tmp4;
};
