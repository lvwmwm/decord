// Module ID: 7154
// Function ID: 7155
// Name: GestureObjects
// Dependencies: [7155, 7156, 7157, 7158, 7159, 7160, 7161, 7162, 7163, 7066, 7043]

// Module 7154 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 7043 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 7066 */;
import TapGesture from "TapGesture" /* 7155 */;
import PanGesture from "PanGesture" /* 7156 */;
import PinchGesture from "PinchGesture" /* 7157 */;
import RotationGesture from "RotationGesture" /* 7158 */;
import FlingGesture from "FlingGesture" /* 7159 */;
import LongPressGesture from "LongPressGesture" /* 7160 */;
import ForceTouchGesture from "ForceTouchGesture" /* 7161 */;
import NativeGesture from "NativeGesture" /* 7162 */;
import ManualGesture from "ManualGesture" /* 7163 */;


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
