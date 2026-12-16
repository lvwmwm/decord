// Module ID: 14542
// Function ID: 14543
// Name: JoinStageView
// Dependencies: [19, 21, 6160, 6154, 14484, 1114, 8083, 14503, 2]
// Exports: default

// Module 14542 (JoinStageView)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import StageChannelParticipants from "StageChannelParticipants" /* 6154 */;
import StageChannelParticipantStoreHooks from "StageChannelParticipantStoreHooks" /* 6160 */;
import StageChannelUtils from "StageChannelUtils" /* 8083 */;
import StageViewWithPromptsDefault from "StageViewWithPrompts" /* 14484 */;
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
