// Module ID: 17579
// Function ID: 17580
// Name: openVideoQuestModal
// Dependencies: [9779, 17570, 1272, 5875, 17580, 2127, 9983, 2]
// Exports: default

// Module 17579 (openVideoQuestModal)
import v1All from "v1" /* 1272 */;
import VideoQuestUtils from "VideoQuestUtils" /* 9983 */;
import QuestStore from "QuestStore" /* 9779 */;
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
      sourceQuestContent(17570)();
    }
  }
  let obj2 = v1All;
  const v4Result = obj2.v4();
  importAll = v4Result;
  const pushLazy = sourceQuestContent(5875).pushLazy;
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
  sourceQuestContent(5875);
  const tmp9 = questId(2127)(17580, dependencyMap.paths);
  const obj4 = questId(9983);
  return pushLazy(tmp9, obj3, obj4.getVideoQuestModalKey(questId));
};
