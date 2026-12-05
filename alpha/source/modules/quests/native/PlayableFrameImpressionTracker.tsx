// Module ID: 19662
// Function ID: 19663
// Name: PlayableFrameImpressionTracker
// Dependencies: [19, 17059, 21, 504, 14454, 6058, 6054, 2]
// Exports: default

// Module 19662 (PlayableFrameImpressionTracker)
import Fragment from "Fragment" /* 21 */;
import react from "react" /* 19 */;
import PlayableStore from "PlayableStore" /* 17059 */;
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
    const QuestContentImpressionTrackerNative = tmp(14454).QuestContentImpressionTrackerNative;
    tmp4 = <QuestContentImpressionTrackerNative adContentId={stateFromStores.id} adCreativeType={frameId(6058).AdCreativeType.PLAYABLE} questContent={frameId(6054).QuestContent.PLAYABLE_SHEET_MOBILE} sourceQuestContent={frameId(6054).QuestContent.QUEST_BAR_MOBILE} overrideVisibility={visible}>{function children() {
      return dependencyMap;
    }}</QuestContentImpressionTrackerNative>;
  }
  return tmp4;
};
