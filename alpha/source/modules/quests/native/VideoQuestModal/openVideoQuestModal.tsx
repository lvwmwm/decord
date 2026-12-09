// Module ID: 17173
// Function ID: 17174
// Name: openVideoQuestModal
// Dependencies: [9650, 17166, 1271, 5772, 17174, 2125, 9853, 2]
// Exports: default

// Module 17173 (openVideoQuestModal)
import v1All from "v1" /* 1271 */;
import VideoQuestUtils from "VideoQuestUtils" /* 9853 */;
import QuestStore from "QuestStore" /* 9650 */;
import size from "module_2" /* 2 */;

let importAll;

const result = size.fileFinishedImporting("modules/quests/native/VideoQuestModal/openVideoQuestModal.tsx");

export default function openVideoQuestModal(questId) {
  let initialStep;
  let questContentPosition;
  questId = questId.questId;
  const sourceQuestContent = questId.sourceQuestContent;
  let obj = QuestStore;
  ({ questContentPosition, initialStep } = questId);
  if (QuestStore.isQuestAccessSuspended) {
    const quest = obj.getQuest(questId);
    let completedAt;
    if (quest != null) {
      const userStatus = quest.userStatus;
      if (userStatus != null) {
        completedAt = userStatus.completedAt;
      }
    }
    if (null == completedAt) {
      sourceQuestContent(17166)();
    }
  }
  let obj2 = v1All;
  const v4Result = obj2.v4();
  importAll = v4Result;
  const pushLazy = sourceQuestContent(5772).pushLazy;
  const obj3 = {
    questId,
    questContentPosition,
    videoSessionId: v4Result,
    initialStep,
    onClose() {
      const obj = VideoQuestUtils;
      const obj2 = { questId, sourceQuestContent, videoSessionId: importAll };
      return obj.handleVideoQuestModalClose(obj2);
    },
    sourceQuestContent
  };
  sourceQuestContent(5772);
  const tmp9 = questId(2125)(17174, dependencyMap.paths);
  const obj4 = questId(9853);
  return pushLazy(tmp9, obj3, obj4.getVideoQuestModalKey(questId));
};
