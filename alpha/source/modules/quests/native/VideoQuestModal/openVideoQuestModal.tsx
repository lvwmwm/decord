// Module ID: 17099
// Function ID: 17100
// Name: openVideoQuestModal
// Dependencies: [9625, 17092, 1271, 5754, 17100, 2124, 9830, 2]
// Exports: default

// Module 17099 (openVideoQuestModal)
import v1All from "v1" /* 1271 */;
import VideoQuestUtils from "VideoQuestUtils" /* 9830 */;
import QuestStore from "QuestStore" /* 9625 */;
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
      sourceQuestContent(17092)();
    }
  }
  let obj2 = v1All;
  const v4Result = obj2.v4();
  importAll = v4Result;
  const pushLazy = sourceQuestContent(5754).pushLazy;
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
  sourceQuestContent(5754);
  const tmp9 = questId(2124)(17100, dependencyMap.paths);
  const obj4 = questId(9830);
  return pushLazy(tmp9, obj3, obj4.getVideoQuestModalKey(questId));
};
