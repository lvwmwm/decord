// Module ID: 14192
// Function ID: 14193
// Name: GuildPowerupsSinglePerkCard
// Dependencies: [19, 21, 14141, 14138, 14139, 14140, 14189, 14193, 2]
// Exports: default

// Module 14192 (GuildPowerupsSinglePerkCard)
import Fragment from "Fragment" /* 21 */;
import usePowerupActiveStatusDefault from "usePowerupActiveStatus" /* 14138 */;
import useGuildPowerupRollbackEnabledDefault from "useGuildPowerupRollbackEnabled" /* 14139 */;
import useCalculatePowerupCardStatus from "useCalculatePowerupCardStatus" /* 14140 */;
import useGetGuildPowerupBannerImageDefault from "useGetGuildPowerupBannerImage" /* 14141 */;
import useGuildPowerupOnShowMoreDefault from "useGuildPowerupOnShowMore" /* 14189 */;
import GuildPowerupsPerkCardDefault from "GuildPowerupsPerkCard" /* 14193 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/premium/powerups/native/GuildPowerupsSinglePerkCard.tsx");

export default function GuildPowerupsSinglePerkCard(badge) {
  let guildId;
  let powerup;
  let tmp4;
  ({ guildId, powerup } = badge);
  badge = badge.badge;
  let str = useGetGuildPowerupBannerImageDefault(powerup, true);
  const tmp = usePowerupActiveStatusDefault(guildId, powerup);
  const tmp2 = useGuildPowerupRollbackEnabledDefault(guildId, powerup, "GuildPowerupsSinglePerkCard");
  const obj = useCalculatePowerupCardStatus;
  const calculatePowerupCardStatus = obj.useCalculatePowerupCardStatus(powerup, tmp, tmp2);
  const obj2 = { title: powerup.title, description: powerup.description, cost: powerup.cost, imageUrl: str, status: calculatePowerupCardStatus, onPress: tmp4, badge };
  tmp4 = useGuildPowerupOnShowMoreDefault(guildId, powerup);
  const tmp5 = jsx;
  const tmp6 = GuildPowerupsPerkCardDefault;
  if (str == null) {
    str = "";
  }
  return tmp5(tmp6, obj2);
};
