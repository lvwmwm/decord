// Module ID: 9407
// Function ID: 9408
// Name: useAppChannelApplicationOptions
// Dependencies: [19, 9408, 7835, 2]
// Exports: useAppChannelApplicationOptions

// Module 9407 (useAppChannelApplicationOptions)
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

function compareOptions(status, status2) {
  let localeCompareResult;
  if (status.status.supported !== status2.status.supported) {
    let num = 1;
    if (status.status.supported) {
      num = -1;
    }
    localeCompareResult = num;
  } else {
    const name = status.application.name;
    localeCompareResult = name.localeCompare(status2.application.name);
  }
  return localeCompareResult;
}
const result = size.fileFinishedImporting("modules/app_channels/useAppChannelApplicationOptions.tsx");

export function useAppChannelApplicationOptions(guildId, channelId, selectedApplicationId, APP_CHANNEL, disabled) {
  let items;
  let length;
  let flag = disabled;
  if (disabled === undefined) {
    flag = false;
  }
  let data1;
  let data;
  let tmp = data1;
  let tmp4;
  const useGuildEmbeddedApplications = data1(data[1]).useGuildEmbeddedApplications;
  data1(data[1]);
  const tmp2 = data;
  if (!flag) {
    tmp4 = guildId;
  }
  const guildEmbeddedApplications = useGuildEmbeddedApplications(APP_CHANNEL, tmp4, channelId);
  data1 = guildEmbeddedApplications.data;
  let isLoading = guildEmbeddedApplications.isLoading;
  const tmpResult = tmp(tmp2[2]);
  const application = tmpResult.useApplication(selectedApplicationId, true);
  data = application.data;
  let obj = {
    options: react.useMemo(() => {
      let id;
      let items = data1;
      if (data1 == null) {
        items = [];
      }
      const items1 = [...items];
      let someResult = null == data;
      const tmp = data;
      if (!someResult) {
        someResult = items1.some((application) => application.application.id === id.id);
      }
      if (!someResult) {
        const obj = { application: tmp, status: { supported: true } };
        items1.push(obj);
      }
      return items1.sort(compareOptions);
    }, items),
    selectedApplication: data,
    isLoading,
    hasNoApplications: 0 === length
  };
  items = [data1, data];
  const isLoading2 = application.isLoading;
  if (!isLoading) {
    isLoading = isLoading2;
  }
  length = undefined;
  if (data1 != null) {
    length = data1.length;
  }
  return obj;
}
