// Module ID: 9409
// Function ID: 9410
// Name: getAppChannelApplicationUnsupportedText
// Dependencies: [9410, 1114, 5579, 4595, 2]
// Exports: default

// Module 9409 (getAppChannelApplicationUnsupportedText)
import intl4 from "intl" /* 1114 */;
import _modDef4595 from "module_4595" /* 4595 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5579 */;
import GuildEmbeddedApplicationUnsupportedReason from "GuildEmbeddedApplicationUnsupportedReason" /* 9410 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/getAppChannelApplicationUnsupportedText.tsx");

export default function getAppChannelApplicationUnsupportedText(supported, arg1) {
  if (!supported.supported) {
    const reason = supported.reason;
    if (GuildEmbeddedApplicationUnsupportedReason.GuildEmbeddedApplicationUnsupportedReason.REQUIRES_BOT === reason) {
      const intl3 = tmp(1114).intl;
      return intl3.string(intl4.t.V4y5nG);
    } else if (GuildEmbeddedApplicationUnsupportedReason.GuildEmbeddedApplicationUnsupportedReason.SURFACE_NOT_SUPPORTED === reason) {
      let v13FYwI;
      const intl2 = tmp(1114).intl;
      const string = intl2.string;
      if (arg1 === EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL) {
        v13FYwI = _modDef4595["13FYwI"];
      } else {
        v13FYwI = tmp(1114).t["iUWcU/"];
      }
      return string(v13FYwI);
    } else {
      const intl = tmp(1114).intl;
      return intl.string(intl4.t.GZa4J0);
    }
  }
};
