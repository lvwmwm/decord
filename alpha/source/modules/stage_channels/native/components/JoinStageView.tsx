// Module ID: 14169
// Function ID: 14170
// Name: JoinStageView
// Dependencies: [19, 21, 5998, 5992, 14111, 1112, 7911, 14130, 2]
// Exports: default

// Module 14169 (JoinStageView)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import StageChannelParticipants from "StageChannelParticipants" /* 5992 */;
import StageChannelParticipantStoreHooks from "StageChannelParticipantStoreHooks" /* 5998 */;
import StageChannelUtils from "StageChannelUtils" /* 7911 */;
import StageViewWithPromptsDefault from "StageViewWithPrompts" /* 14111 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/stage_channels/native/components/JoinStageView.tsx");

export default function JoinStageView(channel) {
  channel = channel.channel;
  const obj = StageChannelParticipantStoreHooks;
  const stageParticipants = obj.useStageParticipants(channel.id, StageChannelParticipants.StageChannelParticipantNamedIndex.SPEAKER);
  const found = stageParticipants.filter((type) => type.type === StageChannelParticipants.StageChannelParticipantTypes.VOICE);
  StageViewWithPromptsDefault;
  const intl = intl2.intl;
  const obj3 = StageChannelUtils;
  return <tmp2 title={intl.string(intl2.t.WZOeQv)} body={obj3.getParticipantNamesText(channel, found)}>{null}</tmp2>;
};
