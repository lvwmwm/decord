// Module ID: 20364
// Function ID: 20365
// Name: qualtrics/NPSTriggerManager
// Dependencies: [5778, 8235, 5107, 7980, 7580, 7979, 7986, 2]

// Module 20364 (qualtrics/NPSTriggerManager)
import QualtricsActionCreators from "QualtricsActionCreators" /* 7979 */;
import SurveyActionTypes from "SurveyActionTypes" /* 7986 */;
import DraftStore2 from "DraftStore" /* 8235 */;
import NewUserStore from "NewUserStore" /* 5778 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5107 */;
import SurveyStore from "SurveyStore" /* 7980 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7580 */;
import size from "module_2" /* 2 */;

const DraftStore = DraftStore2;

const DraftType = DraftStore2.DraftType;
class NPSTriggerManager extends AutomaticLifecycleManager {
  constructor(enabled) {
    let flag = enabled.enabled;
    if (flag === undefined) {
      flag = true;
    }
    const isPlatformBusy = enabled.isPlatformBusy;
    const tmp2 = new NPSTriggerManager(tmp, new.target, this, flag);
    let closure_0 = tmp2;
    tmp2.timer = null;
    tmp2.fired = false;
    tmp2.actions = {
      POST_CONNECTION_OPEN() {
        return navigation.schedule(60000);
      },
      LOGOUT() {
        return navigation.reset();
      }
    };
    tmp2.enabled = flag;
    tmp2.isPlatformBusy = isPlatformBusy;
    return tmp2;
  }
  _initialize() {
    this.schedule(60000);
  }
  _terminate() {
    this.reset();
  }
  schedule(arg0) {
    const self = this;
    const tmp = this.enabled && !self.fired && null == self.timer;
    if (tmp) {
      const _setTimeout = setTimeout;
      self.timer = setTimeout(() => {
        self.timer = null;
        self.fireIfQuiet();
      }, arg0);
    }
  }
  reset() {
    const self = this;
    if (null != this.timer) {
      const _clearTimeout = clearTimeout;
      clearTimeout(self.timer);
    }
    self.timer = null;
    self.fired = false;
  }
  isUserBusy() {
    const channelId = SelectedChannelStore.getChannelId();
    let isPlatformBusyResult = null != SelectedChannelStore.getVoiceChannelId();
    if (!isPlatformBusyResult) {
      isPlatformBusyResult = null != channelId && "" !== DraftStore.getDraft(channelId, DraftType.ChannelMessage);
      const tmp3 = null != channelId && "" !== DraftStore.getDraft(channelId, DraftType.ChannelMessage);
    }
    if (!isPlatformBusyResult) {
      isPlatformBusyResult = null != NewUserStore.getType();
    }
    if (!isPlatformBusyResult) {
      isPlatformBusyResult = null != SurveyStore.getCurrentSurvey();
    }
    if (!isPlatformBusyResult) {
      const self = this;
      isPlatformBusyResult = this.isPlatformBusy();
    }
    return isPlatformBusyResult;
  }
  fireIfQuiet() {
    const self = this;
    if (this.isUserBusy()) {
      self.schedule(30000);
    } else {
      self.fired = true;
      const obj = QualtricsActionCreators;
      obj.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.NPS_TRIGGER);
    }
  }
}
const prototype = NPSTriggerManager.prototype;
const result = size.fileFinishedImporting("modules/qualtrics/NPSTriggerManager.tsx");

export default NPSTriggerManager;
