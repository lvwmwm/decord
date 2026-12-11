// Module ID: 14563
// Function ID: 14564
// Name: ModeratorStartStageHeader
// Dependencies: [19, 21, 14527, 14523, 2]

// Module 14563 (ModeratorStartStageHeader)
import StageActionHeader from "StageActionHeader" /* 14523 */;
import useMyCurrentStageChannelRoleDefault from "useMyCurrentStageChannelRole" /* 14527 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
({ jsx: c3, jsxs: closure_4 } = Fragment);
const memoResult = react.memo(function ModeratorStartStageHeader(channel) {
  let items;
  channel = channel.channel;
  const tmp2 = useMyCurrentStageChannelRoleDefault(channel.id);
  let speaker;
  if (tmp2 != null) {
    speaker = tmp2.speaker;
  }
  const obj = { channel, isStarting: true, children: items };
  const StageChannelCallHeader = StageActionHeader.StageChannelCallHeader;
  const tmp4 = React3;
  if (speaker) {
    const obj2 = { channelId: channel.id };
    speaker = _false(tmp5(14523).MusicMuteButton, obj2);
  }
  items = [speaker, ];
  const obj3 = { channelId: channel.id };
  items[1] = _false(StageActionHeader.StageInviteButton, obj3);
  return tmp4(StageChannelCallHeader, obj);
});
const result = size.fileFinishedImporting("modules/stage_channels/native/components/ModeratorStartStageHeader.tsx");

export default memoResult;
