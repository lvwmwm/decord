// Module ID: 7540
// Function ID: 7541
// Name: doGuildOnboardingHelpers
// Dependencies: [5212, 5218, 1409, 7541, 2]
// Exports: waitForOnboardingCompletion

// Module 7540 (doGuildOnboardingHelpers)
import FlagUtils from "FlagUtils" /* 1409 */;
import GuildMemberConstants from "GuildMemberConstants" /* 5218 */;
import GuildOnboardingActionCreatorsDefault from "GuildOnboardingActionCreators" /* 7541 */;
import GuildMemberStore from "GuildMemberStore" /* 5212 */;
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
