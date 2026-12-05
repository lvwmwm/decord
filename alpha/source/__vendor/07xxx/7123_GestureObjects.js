// Module ID: 7123
// Function ID: 7124
// Name: GestureObjects
// Dependencies: [7124, 7125, 7126, 7127, 7128, 7129, 7130, 7131, 7132, 7035, 7012]

// Module 7123 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 7012 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 7035 */;
import TapGesture from "TapGesture" /* 7124 */;
import PanGesture from "PanGesture" /* 7125 */;
import PinchGesture from "PinchGesture" /* 7126 */;
import RotationGesture from "RotationGesture" /* 7127 */;
import FlingGesture from "FlingGesture" /* 7128 */;
import LongPressGesture from "LongPressGesture" /* 7129 */;
import ForceTouchGesture from "ForceTouchGesture" /* 7130 */;
import NativeGesture from "NativeGesture" /* 7131 */;
import ManualGesture from "ManualGesture" /* 7132 */;


export const GestureObjects = {
  Tap() {
    const tapGesture = new TapGesture.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new PanGesture.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new PinchGesture.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new RotationGesture.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new FlingGesture.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new LongPressGesture.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new ForceTouchGesture.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new NativeGesture.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new ManualGesture.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new hoverGestureHandlerProps.HoverGesture();
    return hoverGesture;
  },
  Race() {
    const items = [...arguments];
    return ComposedGesture.ComposedGesture(...items);
  },
  Simultaneous() {
    const items = [...arguments];
    return ComposedGesture.SimultaneousGesture(...items);
  },
  Exclusive() {
    const items = [...arguments];
    return ComposedGesture.ExclusiveGesture(...items);
  }
};
