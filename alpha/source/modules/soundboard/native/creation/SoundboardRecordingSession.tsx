// Module ID: 20650
// Function ID: 20651
// Name: SoundboardRecordingSession
// Dependencies: [5, 12968, 2]

// Module 20650 (SoundboardRecordingSession)
import VoiceMessageConstants from "VoiceMessageConstants" /* 12968 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c0, c3;

let closure_1 = VoiceMessageConstants.VOICE_RECORDING_MIN_DURATION_MILLIS;
const result = size.fileFinishedImporting("modules/soundboard/native/creation/SoundboardRecordingSession.tsx");
class SoundboardRecordingSession {
  constructor(engine, listener) {
    let obj = Object.create(new.target.prototype);
    obj.status = "idle";
    obj.takeId = 0;
    obj.isWanted = false;
    obj.hasQueuedStart = false;
    obj.isInDeleteZone = false;
    obj.engineState = "off";
    obj.startTime = 0;
    obj.samples = [];
    obj.pendingPeak = 0;
    obj.interval = null;
    obj.start = _asyncToGenerator(async (arg0, value) => {
      if (c0 === 2) {
        c0 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c0 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c0 = 3;
              throw value;
            } else if (arg0 === 2) {
              c0 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              const tmp4 = "idle" !== obj.status && "starting" !== obj5.status;
              if (!tmp4) {
                obj.isWanted = true;
                obj.isInDeleteZone = false;
                if ("starting" !== obj.status) {
                  if ("off" === obj.engineState) {
                    c1 = 1;
                    c0 = 1;
                    const obj4 = { value: obj.beginTake(), done: false };
                    return obj4;
                  } else {
                    obj.hasQueuedStart = true;
                  }
                }
              }
            }
          } else if (arg0 === 1) {
            c0 = 3;
            throw value;
          } else if (arg0 === 2) {
            c0 = 3;
            obj = { value, done: true };
            return obj;
          }
          c0 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp5) {
          c0 = 3;
          throw tmp5;
        }
      }
    });
    obj.release = function release() {
      if (obj.isWanted) {
        obj.isWanted = false;
        if ("recording" === obj.status) {
          if (obj.isInDeleteZone) {
            obj.cancel();
          } else {
            obj.finish();
          }
        }
      }
    };
    obj.handleLevel = function handleLevel(arg0) {
      if ("recording" === obj.status) {
        const _Math = Math;
        obj.pendingPeak = Math.max(obj.pendingPeak, arg0);
      }
    };
    obj.handleTick = function handleTick() {
      if ("recording" === obj.status) {
        const _performance = performance;
        const diff = performance.now() - obj.startTime;
        if (diff >= 15000) {
          if (obj.isInDeleteZone) {
            obj.cancel();
          } else {
            const listener2 = obj.listener;
            const items = [];
            const onProgress2 = listener2.onProgress;
            HermesBuiltin.arraySpread(items, obj.samples, 0);
            onProgress2(items, 15000);
            obj.finish();
          }
        } else {
          const samples = obj.samples;
          const items1 = [obj.pendingPeak, obj.samples.length];
          samples.push(items1);
          obj.pendingPeak = 0;
          const listener = obj.listener;
          const items2 = [];
          const onProgress = listener.onProgress;
          HermesBuiltin.arraySpread(items2, obj.samples, 0);
          onProgress(items2, diff);
        }
      }
    };
    obj.engine = engine;
    obj.listener = listener;
    return obj;
  }
  beginTake() {
    const self = this;
    return (async (arg0, value) => {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c2;
        try {
          let closure_0;
          let isWanted;
          let c1;
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp;
              closure_0 = undefined;
              isWanted = undefined;
              const sum = self.takeId + 1;
              self.takeId = sum;
              c1 = sum;
              self.setStatus("starting");
              c2 = 1;
              const engine2 = self.engine;
              c3 = 2;
              c4 = 1;
              const obj4 = { value: engine2.requestPermission(), done: false };
              return obj4;
            }
          } else if (1 === c3) {
            c2 = 0;
            if (c1 !== closure_129_0.takeId) {
              c4 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } else {
              closure_129_0.setStatus("idle");
              const listener3 = closure_129_0.listener;
              listener3.onStartFailed();
              c4 = 3;
              const obj5 = { value: undefined, done: true };
              return obj5;
            }
          } else {
            if (2 === c3) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 0;
                c4 = 3;
                const obj6 = { value, done: true };
                return obj6;
              } else {
                closure_0 = value;
                c2 = 0;
                if (c1 === closure_129_0.takeId) {
                  isWanted = closure_129_0.isWanted;
                  const tmp38 = closure_0;
                  if (tmp38) {
                    const tmp40 = isWanted;
                    if (tmp40) {
                      closure_129_0.samples = [];
                      closure_129_0.pendingPeak = 0;
                      closure_129_0.engineState = "starting";
                      c2 = 2;
                      const engine = closure_129_0.engine;
                      c3 = 4;
                      c4 = 1;
                      const obj7 = { value: engine.start(closure_129_0.handleLevel), done: false };
                      return obj7;
                    }
                  }
                  closure_129_0.setStatus("idle");
                }
              }
            } else if (3 === c3) {
              c2 = 0;
              closure_129_0.engineState = "off";
              closure_129_0.startQueuedTake();
              if (c1 !== closure_129_0.takeId) {
                c4 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else {
                closure_129_0.setStatus("idle");
                const listener2 = closure_129_0.listener;
                listener2.onStartFailed();
                c4 = 3;
                const obj8 = { value: undefined, done: true };
                return obj8;
              }
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 0;
              c4 = 3;
              const obj9 = { value, done: true };
              return obj9;
            } else {
              c2 = 0;
              closure_129_0.engineState = "on";
              if (c1 === closure_129_0.takeId) {
                if (closure_129_0.isWanted) {
                  const _performance = performance;
                  closure_129_0.startTime = performance.now();
                  const _setInterval = setInterval;
                  closure_129_0.interval = setInterval(closure_129_0.handleTick, 100);
                  closure_129_0.setStatus("recording");
                  const listener = closure_129_0.listener;
                  listener.onRecordingStarted();
                }
              }
              if (c1 === closure_129_0.takeId) {
                closure_129_0.setStatus("idle");
              }
              closure_129_0.stopEngine();
              c4 = 3;
              const obj = { value: undefined, done: true };
              return obj;
            }
            c4 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp65) {
          if (0 === c2) {
            c4 = 3;
            throw tmp65;
          } else if (1 === c2) {
            c3 = 1;
          } else {
            c3 = 3;
          }
        }
      }
    })();
  }
  finish() {
    const self = this;
    return self(function*(arg0, value) {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let takeId;
          let durationSecs;
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let closure_0 = tmp;
              takeId = undefined;
              durationSecs = undefined;
              self.isWanted = false;
              if ("recording" === self.status) {
                takeId = self.takeId;
                self.setStatus("stopping");
                c2 = 1;
                c3 = 1;
                const obj4 = { value: self.stopEngine(), done: false };
                return obj4;
              }
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            durationSecs = value;
            if (takeId === closure_129_0.takeId) {
              closure_129_0.setStatus("idle");
              const tmp9 = null == durationSecs || 1000 * durationSecs.durationSecs < durationSecs;
              if (!tmp9) {
                const listener = closure_129_0.listener;
                listener.onFinished(durationSecs);
              }
            }
          }
          c3 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp19) {
          c3 = 3;
          throw tmp19;
        }
      }
    })();
  }
  cancel() {
    const self = this;
    this.isWanted = false;
    this.hasQueuedStart = false;
    if ("idle" !== this.status) {
      self.takeId = self.takeId + 1;
      self.setStatus("idle");
      if ("on" === self.engineState) {
        self.stopEngine();
      }
    }
  }
  setStatus(status) {
    const self = this;
    if ("recording" !== status) {
      self.clearInterval();
    }
    if (self.status !== status) {
      self.status = status;
      if ("idle" === status) {
        self.isInDeleteZone = false;
      }
      const listener = self.listener;
      listener.onStatusChange(status);
    }
  }
  clearInterval() {
    const self = this;
    if (null != this.interval) {
      const _clearInterval = clearInterval;
      clearInterval(self.interval);
      self.interval = null;
    }
  }
  stopEngine() {
    const self = this;
    return (async (arg0, value) => {
      value = tmp4;
      if ("on" !== self.engineState) {
        return null;
      }
      self.engineState = "stopping";
      self.clearInterval();
      const samples = self.samples;
      value = null;
      const engine = self.engine;
      await engine.stop(samples.map((item) => {
        let tmp;
        [tmp] = item;
        return tmp;
      }));
      if (1 === c3) {
        let c2 = 0;
      } else if (arg0 === 1) {
        let c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c2 = 0;
        c4 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c2 = 0;
      }
      closure_129_0.engineState = "off";
      closure_129_0.startQueuedTake();
      return value;
    })();
  }
  startQueuedTake() {
    const self = this;
    if (this.hasQueuedStart) {
      self.hasQueuedStart = false;
      const isWanted = self.isWanted && "idle" === self.status;
      if (isWanted) {
        self.beginTake();
      }
    }
  }
}
const prototype = SoundboardRecordingSession.prototype;

export default SoundboardRecordingSession;
export const MAX_RECORDING_SECONDS = 15;
