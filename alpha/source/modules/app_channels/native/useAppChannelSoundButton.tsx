// Module ID: 15112
// Function ID: 15113
// Name: useAppChannelSoundButton
// Dependencies: [19, 5579, 5580, 5581, 15113, 504, 15114, 14273, 2]
// Exports: default

// Module 15112 (useAppChannelSoundButton)
import FramesConstants from "FramesConstants" /* 5580 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import useFrameBySurfaceDefault from "useFrameBySurface" /* 15113 */;
import react from "react" /* 19 */;
import FramesStore from "FramesStore" /* 5579 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/app_channels/native/useAppChannelSoundButton.tsx");

export default function useAppChannelSoundButton(application_id, arg1) {
  let deviceMuted;
  _require = application_id;
  const items = [, ];
  ({ id: arr[0], guild_id: arr[1] } = application_id);
  const memo = react.useMemo(() => {
    const obj = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, channelId: application_id.id, guildId: application_id.guild_id };
    return obj;
  }, items);
  let tmp4 = null;
  const tmp3 = useFrameBySurfaceDefault;
  if (arg1) {
    application_id = application_id.application_id;
    if (application_id == null) {
      application_id = null;
    }
    tmp4 = application_id;
  }
  const tmp3Result = tmp3(tmp4, memo);
  let obj = require("get initialized");
  const items1 = [FramesStore];
  const stateFromStores = obj.useStateFromStores(items1, () => deviceMuted.isDeviceMuted());
  let tmp9 = null;
  if (isLaunched(tmp3Result)) {
    tmp9 = null;
    const tmp7Result = require("conjureFrameSound");
    if (tmp7Result.showsFrameSoundToggle(tmp3Result)) {
      const obj2 = { iconSize: "md" };
      const tmp7Result2 = require("getConjureAppSoundButton");
      const merged = Object.assign(tmp7Result2.getConjureAppSoundToggle(tmp3Result.id, tmp3Result.data.userMuted, stateFromStores));
      tmp9 = obj2;
    }
  }
  return tmp9;
};
