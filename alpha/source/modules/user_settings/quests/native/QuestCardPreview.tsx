// Module ID: 17418
// Function ID: 17419
// Name: QuestCardPreview
// Dependencies: [21, 14700, 6179, 17419, 1114, 17322, 575, 2]
// Exports: QuestCardPreview

// Module 17418 (QuestCardPreview)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import QuestTypes from "QuestTypes" /* 6179 */;
import QuestCard2 from "QuestCard" /* 17322 */;
import MobileQuestPreviewContainerDefault from "MobileQuestPreviewContainer" /* 17419 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/quests/native/QuestCardPreview.tsx");

export function QuestCardPreview(quest) {
  quest = quest.quest;
  const QuestContentImpressionTrackerNative = quest(14700).QuestContentImpressionTrackerNative;
  return <QuestContentImpressionTrackerNative questOrQuests={quest} questContent={quest(6179).QuestContent.INTERNAL_PREVIEW_TOOL} sourceQuestContent={quest(6179).QuestContent.INTERNAL_PREVIEW_TOOL} trackGuildAndChannelMetadata={false}>{function children() {
    MobileQuestPreviewContainerDefault;
    const intl = intl2.intl;
    ({ quest, containerPadding: nativeDefault.space.PX_16, sourceQuestContent: QuestTypes.QuestContent.INTERNAL_PREVIEW_TOOL });
    const QuestCard = QuestCard2.QuestCard;
    return <tmp title={intl.string(intl2.t.BDUDau)}>{null}</tmp>;
  }}</QuestContentImpressionTrackerNative>;
}
