// Module ID: 19841
// Function ID: 19842
// Name: conjureHomeInspirationArt
// Dependencies: [19842, 19843, 19844, 19845, 19846, 19847, 19848, 19849, 2, 19850]
// Exports: conjureHomeCarouselEntries

// Module 19841 (conjureHomeInspirationArt)
import AssetRegistry from "AssetRegistry" /* 19842 */;
import AssetRegistry2 from "AssetRegistry" /* 19843 */;
import AssetRegistry3 from "AssetRegistry" /* 19844 */;
import AssetRegistry4 from "AssetRegistry" /* 19845 */;
import AssetRegistry5 from "AssetRegistry" /* 19846 */;
import AssetRegistry6 from "AssetRegistry" /* 19847 */;
import AssetRegistry7 from "AssetRegistry" /* 19848 */;
import conjureHomeInspirationEntries from "conjureHomeInspirationEntries" /* 19849 */;
import AssetRegistry8 from "AssetRegistry" /* 19850 */;
import size from "module_2" /* 2 */;

let obj = { "server-calendar": AssetRegistry, "cowboy-chat-bot": AssetRegistry2, "library-voice-channel": AssetRegistry3, "flappy-discord": AssetRegistry4, "no-yelling": AssetRegistry5, "what-should-we-play": AssetRegistry6, "kd-tracker": AssetRegistry7 };
let result = size.fileFinishedImporting("modules/conjure/home/native/conjureHomeInspirationArt.tsx");

export default obj;
export const CONJURE_HOME_INSPIRATION_BACKDROP = AssetRegistry8;
export function conjureHomeCarouselEntries() {
  obj = conjureHomeInspirationEntries;
  const result = obj.conjureHomeInspirationEntries();
  return result.filter((item) => null != obj[item.id]);
}
