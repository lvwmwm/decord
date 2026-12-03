// Module ID: 14151
// Function ID: 14152
// Name: useStageSummary
// Dependencies: [5998, 5992, 1112, 2]
// Exports: default

// Module 14151 (useStageSummary)
import intl3 from "intl" /* 1112 */;
import StageChannelParticipants from "StageChannelParticipants" /* 5992 */;
import StageChannelParticipantStoreHooks from "StageChannelParticipantStoreHooks" /* 5998 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/stage_channels/useStageSummary.tsx");

export default function useStageSummary(id) {
  const obj = StageChannelParticipantStoreHooks;
  const actualStageSpeakerCount = obj.useActualStageSpeakerCount(id);
  const obj2 = StageChannelParticipantStoreHooks;
  const count = obj2.useStageParticipantsCount(id, StageChannelParticipants.StageChannelParticipantNamedIndex.AUDIENCE);
  const intl = intl3.intl;
  const formatToPlainStringResult = intl.formatToPlainString(intl3.t.chmM9N, { count: actualStageSpeakerCount });
  const intl2 = intl3.intl;
  return "" + formatToPlainStringResult + " \u00B7 " + intl2.formatToPlainString(intl3.t["+v2pN2"], { count });
};
