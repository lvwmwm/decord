// Module ID: 20492
// Function ID: 20493
// Name: GuildSettingsStickerCreateModal
// Dependencies: [19, 21, 10624, 1506, 5705, 10627, 1113, 20493, 2]
// Exports: default

// Module 20492 (GuildSettingsStickerCreateModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import Link from "Link" /* 1506 */;
import GuildSettingsStickerCreateDefault from "GuildSettingsStickerCreate" /* 20493 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let dependencyMap;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/guild_settings/server_monetization/stickers/native/GuildSettingsStickerCreateModal.tsx");

export default function GuildSettingsStickerCreateModal(arg0) {
  let c2;
  let c3;
  let guildId;
  let onFinish;
  let ref;
  let stickerId;
  let tdhW5b;
  ({ guildId: require, stickerId } = arg0);
  dependencyMap = undefined;
  c3 = undefined;
  ({ onGoBack: c2, ref: c3 } = stickerId(10624)());
  stickerId(10624)();
  const obj = Link;
  const isFocused = obj.useIsFocused();
  stickerId(5705)(() => {
    onFinish(true);
    return true;
  }, isFocused);
  const tmp7 = stickerId(10627);
  const intl = intl2.intl;
  const string = intl.string;
  const tmp6 = c3;
  if (null != stickerId) {
    tdhW5b = tmp3(1113).t.tdhW5b;
  } else {
    tdhW5b = tmp3(1113).t["3DzNjU"];
  }
  const obj2 = {
    screenKey: "guild-settings-sticker-create",
    title: string(tdhW5b),
    render() {
      return jsx(GuildSettingsStickerCreateDefault, { ref, guildId: require, stickerId, onFinish });
    }
  };
  return tmp6(tmp7, obj2);
};
