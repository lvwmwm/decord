// Module ID: 19849
// Function ID: 19850
// Name: getFrameIFrameQueryParams
// Dependencies: [7780, 14237, 19850, 19851, 19846, 2]
// Exports: default, useFrameIFrameQueryParams

// Module 19849 (getFrameIFrameQueryParams)
import DiscordEnvironment from "DiscordEnvironment" /* 14237 */;
import react from "react" /* 19846 */;
import getFrameLaunchContextQueryParamsDefault from "getFrameLaunchContextQueryParams" /* 19850 */;
import getFrameSurfaceQueryParamsDefault from "getFrameSurfaceQueryParams" /* 19851 */;
import FrameTraceGrantStore from "FrameTraceGrantStore" /* 7780 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/getFrameIFrameQueryParams.tsx");

export default function getFrameIFrameQueryParams(data, platform, arg2, discord_trace_grant) {
  let discordEnvQueryParams = arg2;
  if (arg2 === undefined) {
    const obj = DiscordEnvironment;
    discordEnvQueryParams = obj.getDiscordEnvQueryParams();
  }
  const obj2 = { instance_id: "example-cl-instance", platform, discord_proxy_ticket: data.data.proxyTicket };
  const merged = Object.assign(getFrameLaunchContextQueryParamsDefault(data.data));
  const merged1 = Object.assign(discordEnvQueryParams);
  const merged2 = Object.assign(getFrameSurfaceQueryParamsDefault(data.surface));
  if (null != discord_trace_grant) {
    obj2.discord_trace_grant = discord_trace_grant;
  }
  return obj2;
};
export function useFrameIFrameQueryParams(data, platform) {
  let grant;
  let obj = react;
  const items = [data.data.url];
  const memoOne = obj.useMemoOne(() => {
    const obj = DiscordEnvironment;
    return obj.getDiscordEnvQueryParams();
  }, items);
  const items1 = [data.data.proxyTicket];
  const obj2 = react;
  const memoOne1 = obj2.useMemoOne(() => grant.getGrant(), items1);
  let discordEnvQueryParams = memoOne;
  if (memoOne === undefined) {
    const tmpResult = DiscordEnvironment;
    discordEnvQueryParams = tmpResult.getDiscordEnvQueryParams();
  }
  const obj3 = { instance_id: "example-cl-instance", platform, discord_proxy_ticket: data.data.proxyTicket };
  const merged = Object.assign(getFrameLaunchContextQueryParamsDefault(data.data));
  const merged1 = Object.assign(discordEnvQueryParams);
  const merged2 = Object.assign(getFrameSurfaceQueryParamsDefault(data.surface));
  if (null != memoOne1) {
    obj3.discord_trace_grant = memoOne1;
  }
  return obj3;
}
