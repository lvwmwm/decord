// Module ID: 20216
// Function ID: 20217
// Name: getFrameIFrameQueryParams
// Dependencies: [14465, 20217, 20218, 20213, 7924, 2]
// Exports: default, useFrameIFrameQueryParams

// Module 20216 (getFrameIFrameQueryParams)
import frameLaunchTracing from "frameLaunchTracing" /* 7924 */;
import DiscordEnvironment from "DiscordEnvironment" /* 14465 */;
import react from "react" /* 20213 */;
import getFrameLaunchContextQueryParamsDefault from "getFrameLaunchContextQueryParams" /* 20217 */;
import getFrameSurfaceQueryParamsDefault from "getFrameSurfaceQueryParams" /* 20218 */;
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
  if (data.data.proxyTicketForRefresh) {
    obj2.discord_frame_refresh = "true";
  }
  return obj2;
};
export function useFrameIFrameQueryParams(data, platform) {
  let obj = react;
  const items = [data.data.url];
  const memoOne = obj.useMemoOne(() => {
    const obj = DiscordEnvironment;
    return obj.getDiscordEnvQueryParams();
  }, items);
  const items1 = [data.data.proxyTicket];
  const obj2 = react;
  const memoOne1 = obj2.useMemoOne(() => {
    const obj = frameLaunchTracing;
    return obj.getLaunchTraceGrant();
  }, items1);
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
  if (data.data.proxyTicketForRefresh) {
    obj3.discord_frame_refresh = "true";
  }
  return obj3;
}
