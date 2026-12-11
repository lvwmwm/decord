// Module ID: 7467
// Function ID: 7468
// Name: doGuildOnboardingHelpers
// Dependencies: [5150, 5156, 1407, 7468, 2]
// Exports: waitForOnboardingCompletion

// Module 7467 (doGuildOnboardingHelpers)
import FlagUtils from "FlagUtils" /* 1407 */;
import GuildMemberConstants from "GuildMemberConstants" /* 5156 */;
import GuildOnboardingActionCreatorsDefault from "GuildOnboardingActionCreators" /* 7468 */;
import GuildMemberStore from "GuildMemberStore" /* 5150 */;
import size from "module_2" /* 2 */;

const GuildMemberFlags = GuildMemberConstants.GuildMemberFlags;
let result = size.fileFinishedImporting("modules/guild_onboarding/doGuildOnboardingHelpers.tsx");

export function waitForOnboardingCompletion(arg0) {
  let closure_0 = arg0;
  const promise = new Promise((arg0) => {
    closure_0 = arg0;
    const result = GuildMemberStore.addConditionalChangeListener(() => {
      const selfMember = GuildMemberStore.getSelfMember(closure_0);
      let num;
      const hasFlag = FlagUtils.hasFlag;
      FlagUtils;
      const tmp = closure_0;
      if (selfMember != null) {
        num = selfMember.flags;
      }
      if (num == null) {
        num = 0;
      }
      const hasFlagResult = hasFlag(num, GuildMemberFlags.COMPLETED_ONBOARDING);
      let flag = !hasFlagResult;
      if (hasFlagResult) {
        const obj = GuildOnboardingActionCreatorsDefault;
        obj.finishOnboarding(tmp);
        closure_0();
        flag = false;
      }
      return flag;
    });
  });
  return promise;
}
