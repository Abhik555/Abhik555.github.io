"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Draggable } from "gsap/Draggable";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Flip } from "gsap/Flip";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Observer } from "gsap/Observer";
import { Physics2DPlugin } from "gsap/Physics2DPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

let registered = false;

export function registerGsapPlugins() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(
    ScrollTrigger,
    SplitText,
    Flip,
    DrawSVGPlugin,
    Draggable,
    InertiaPlugin,
    MotionPathPlugin,
    Physics2DPlugin,
    ScrambleTextPlugin,
    CustomEase,
    Observer
  );
  CustomEase.create("indexExpo", "M0,0 C0.16,1 0.3,1 1,1");
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
}

registerGsapPlugins();

export {
  gsap,
  ScrollTrigger,
  SplitText,
  Flip,
  DrawSVGPlugin,
  Draggable,
  InertiaPlugin,
  MotionPathPlugin,
  Physics2DPlugin,
  ScrambleTextPlugin,
  CustomEase,
  Observer,
};
