import { PerspectiveCamera, Vector3 } from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { FocusFollower } from './FocusFollower';

export type FocusTargetResolver = (target: Vector3) => boolean;

interface CameraTransition {
  startPosition: Vector3;
  startTarget: Vector3;
  endPosition: Vector3;
  endTarget: Vector3;
  elapsedSeconds: number;
  durationSeconds: number;
  focusedPlanetRadius: number | null;
}

const TRANSITION_DURATION_SECONDS = 0.75;
const HOME_MIN_DISTANCE = 5;
const HOME_MAX_DISTANCE = 72;
const CAMERA_FAR_PLANE = 180;

export class CameraController {
  readonly camera: PerspectiveCamera;
  readonly controls: OrbitControls;

  private readonly homePosition = new Vector3(0, 7, 13);
  private readonly homeTarget = new Vector3();
  private readonly focusDirection = new Vector3(0.85, 0.55, 1).normalize();
  private readonly focusFollower = new FocusFollower();
  private readonly resolvedFocusTarget = new Vector3();
  private readonly focusMovement = new Vector3();
  private readonly prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  private focusTargetResolver: FocusTargetResolver | undefined;
  private transition: CameraTransition | undefined;
  private verticalFraming = 0;
  private targetVerticalFraming = 0;

  constructor(canvas: HTMLCanvasElement, aspect: number) {
    this.camera = new PerspectiveCamera(48, aspect, 0.1, CAMERA_FAR_PLANE);
    this.fitHome(aspect);
    this.camera.position.copy(this.homePosition);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.target.copy(this.homeTarget);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.enablePan = false;
    this.controls.minDistance = HOME_MIN_DISTANCE;
    this.controls.maxDistance = HOME_MAX_DISTANCE;
    this.controls.update();
  }

  private fitHome(aspect: number): void {
    // Reserve enough horizontal space to see the inner planets on portrait screens.
    const halfWidth = 5.6;
    const distance = halfWidth / (Math.tan((this.camera.fov * Math.PI) / 360) * aspect);
    this.homePosition.set(0, 7, 13);
    this.homePosition.setLength(
      Math.min(36, Math.max(this.homePosition.length(), distance)),
    );
  }

  resize(aspect: number): void {
    const atHome =
      !this.transition &&
      !this.focusTargetResolver &&
      this.camera.position.distanceToSquared(this.homePosition) < 1e-6;
    this.fitHome(aspect);
    if (atHome) this.camera.position.copy(this.homePosition);
    if (this.transition?.focusedPlanetRadius === null)
      this.transition.endPosition.copy(this.homePosition);
    this.camera.aspect = aspect;
    this.updateProjection();
  }

  setVerticalFraming(offset: number): void {
    this.targetVerticalFraming = offset;
  }

  focusOn(
    resolveTarget: FocusTargetResolver,
    planetRadius: number,
    reliefRadius?: number,
  ): void {
    if (!resolveTarget(this.resolvedFocusTarget)) {
      return;
    }

    const target = this.resolvedFocusTarget;
    // Include protruding terrain and rings at the selected scale on portrait screens.
    const halfFov = (this.camera.fov * Math.PI) / 360;
    const fitAngle = Math.atan(
      Math.tan(halfFov) * Math.min(1, this.camera.aspect) * 0.87,
    );
    const fitDistance =
      reliefRadius === undefined ? 0 : (reliefRadius * 1.12) / Math.sin(fitAngle);
    const distance = Math.max(
      planetRadius * 4.5,
      3.2,
      fitDistance,
      (reliefRadius ?? 0) * 3.5,
    );
    const endPosition = target
      .clone()
      .add(this.focusDirection.clone().multiplyScalar(distance));

    this.focusTargetResolver = resolveTarget;
    this.focusFollower.begin(target);
    this.startTransition(endPosition, target, planetRadius);
  }

  resetFocus(): void {
    this.focusTargetResolver = undefined;
    this.focusFollower.clear();
    this.startTransition(this.homePosition, this.homeTarget, null);
  }

  update(deltaSeconds: number): void {
    this.updateVerticalFraming(deltaSeconds);
    this.updateFocusedTarget();

    if (this.transition !== undefined) {
      this.updateTransition(deltaSeconds);
      return;
    }

    this.controls.update();
  }

  dispose(): void {
    this.controls.dispose();
  }

  private updateVerticalFraming(deltaSeconds: number): void {
    const difference = this.targetVerticalFraming - this.verticalFraming;
    if (difference === 0) {
      return;
    }

    this.verticalFraming =
      this.prefersReducedMotion || Math.abs(difference) < 0.0005
        ? this.targetVerticalFraming
        : this.verticalFraming + difference * (1 - Math.exp(-12 * deltaSeconds));
    this.updateProjection();
  }

  private updateProjection(): void {
    if (this.verticalFraming === 0) {
      this.camera.clearViewOffset();
      return;
    }

    // Shift the projected center by a fraction of the viewport height, keeping
    // the same field of view and the selected planet as the orbit pivot.
    const { aspect } = this.camera;
    this.camera.setViewOffset(aspect, 1, 0, this.verticalFraming, aspect, 1);
  }

  private startTransition(
    endPosition: Vector3,
    endTarget: Vector3,
    focusedPlanetRadius: number | null,
  ): void {
    const transition: CameraTransition = {
      startPosition: this.camera.position.clone(),
      startTarget: this.controls.target.clone(),
      endPosition: endPosition.clone(),
      endTarget: endTarget.clone(),
      elapsedSeconds: 0,
      durationSeconds: this.prefersReducedMotion ? 0 : TRANSITION_DURATION_SECONDS,
      focusedPlanetRadius,
    };

    this.controls.enabled = false;
    this.transition = transition;

    if (transition.durationSeconds === 0) {
      this.finishTransition(transition);
    }
  }

  private updateTransition(deltaSeconds: number): void {
    const transition = this.transition;

    if (transition === undefined) {
      return;
    }

    transition.elapsedSeconds += deltaSeconds;
    const progress = Math.min(
      transition.elapsedSeconds / transition.durationSeconds,
      1,
    );
    const easedProgress = 1 - Math.pow(1 - progress, 3);

    this.camera.position.lerpVectors(
      transition.startPosition,
      transition.endPosition,
      easedProgress,
    );
    this.controls.target.lerpVectors(
      transition.startTarget,
      transition.endTarget,
      easedProgress,
    );
    this.camera.lookAt(this.controls.target);

    if (progress === 1) {
      this.finishTransition(transition);
    }
  }

  private updateFocusedTarget(): void {
    if (
      this.focusTargetResolver === undefined ||
      !this.focusTargetResolver(this.resolvedFocusTarget) ||
      !this.focusFollower.update(this.resolvedFocusTarget, this.focusMovement)
    ) {
      return;
    }

    const transition = this.transition;

    if (transition === undefined) {
      this.camera.position.add(this.focusMovement);
      this.controls.target.add(this.focusMovement);
      return;
    }

    transition.startPosition.add(this.focusMovement);
    transition.startTarget.add(this.focusMovement);
    transition.endPosition.add(this.focusMovement);
    transition.endTarget.add(this.focusMovement);
  }

  private finishTransition(transition: CameraTransition): void {
    this.camera.position.copy(transition.endPosition);
    this.controls.target.copy(transition.endTarget);

    if (transition.focusedPlanetRadius === null) {
      this.controls.minDistance = HOME_MIN_DISTANCE;
      this.controls.maxDistance = HOME_MAX_DISTANCE;
    } else {
      this.controls.minDistance = Math.max(transition.focusedPlanetRadius * 1.8, 1.2);
      this.controls.maxDistance = Math.max(transition.focusedPlanetRadius * 9, 8);
    }

    this.transition = undefined;
    this.controls.enabled = true;
    this.controls.update();
  }
}
