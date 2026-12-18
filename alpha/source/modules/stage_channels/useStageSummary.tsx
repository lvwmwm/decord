// Module ID: 14592
// Function ID: 14593
// Name: useStageSummary
// Dependencies: [6185, 6179, 1114, 2]
// Exports: default

// Module 14592 (useStageSummary)
import intl3 from "intl" /* 1114 */;
import StageChannelParticipants from "StageChannelParticipants" /* 6179 */;
import StageChannelParticipantStoreHooks from "StageChannelParticipantStoreHooks" /* 6185 */;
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
