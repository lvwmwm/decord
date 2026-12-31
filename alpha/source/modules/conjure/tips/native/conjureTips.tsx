// Module ID: 19761
// Function ID: 19762
// Name: conjureTips
// Dependencies: [19762, 19767, 19768, 2]

// Module 19761 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19762 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19767 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19768 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
