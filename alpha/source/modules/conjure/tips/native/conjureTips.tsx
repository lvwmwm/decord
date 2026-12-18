// Module ID: 19565
// Function ID: 19566
// Name: conjureTips
// Dependencies: [19566, 19573, 19574, 2]

// Module 19565 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19566 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19573 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19574 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
