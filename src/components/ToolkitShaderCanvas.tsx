'use client';

import React, { Component, useEffect, useState } from 'react';
import { useThree } from '@react-three/fiber';
import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react';

interface ShaderErrorBoundaryProps {
  onError: () => void;
  children: React.ReactNode;
}

interface ShaderErrorBoundaryState {
  hasError: boolean;
}

class ShaderErrorBoundary extends Component<
  ShaderErrorBoundaryProps,
  ShaderErrorBoundaryState
> {
  state: ShaderErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ShaderErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export type ToolkitShaderVariant = 'aiml' | 'software' | 'studio';

export interface ToolkitShaderCanvasProps {
  animate: boolean;
  onUnavailable: () => void;
  variant?: ToolkitShaderVariant;
  rootMargin?: string;
}

const SHADER_PRESETS = {
  aiml: {
    opacityClass: 'opacity-[0.84]',
    uTime: 3.2,
    uSpeed: 0.22,
    uStrength: 2.4,
    uDensity: 2.6,
    uFrequency: 4.4,
    rotationX: 12,
    rotationY: 0,
    rotationZ: 18,
    color1: '#C46D4E',
    color2: '#D99A91',
    color3: '#F7F1E7',
    brightness: 0.94,
    reflection: 0.48,
  },
  software: {
    opacityClass: 'opacity-[0.82]',
    uTime: 5.8,
    uSpeed: 0.19,
    uStrength: 2.2,
    uDensity: 2.3,
    uFrequency: 4.0,
    rotationX: 12,
    rotationY: 0,
    rotationZ: -24,
    color1: '#789B9A',
    color2: '#D9C3A5',
    color3: '#F7F1E7',
    brightness: 0.96,
    reflection: 0.44,
  },
  studio: {
    opacityClass: 'opacity-[0.85]',
    uTime: 7.4,
    uSpeed: 0.2,
    uStrength: 2.35,
    uDensity: 2.25,
    uFrequency: 4.2,
    rotationX: 12,
    rotationY: 0,
    rotationZ: 34,
    color1: '#D99A91',
    color2: '#B77C83',
    color3: '#F7F1E7',
    brightness: 0.93,
    reflection: 0.46,
  },
} as const;

function CanvasActivityController({ animate }: { animate: boolean }) {
  const set = useThree((state) => state.set);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    set({ frameloop: animate ? 'always' : 'never' });
    invalidate();
  }, [animate, set, invalidate]);

  return null;
}

/**
 * Isolated WebGL / Three.js ShaderGradient layer dynamically loaded only when a
 * Toolkit collection approaches the viewport. Tuned per collection for organic
 * light folds behind translucent Liquid Glass surfaces.
 */
export default function ToolkitShaderCanvas({
  animate,
  onUnavailable,
  variant = 'aiml',
  rootMargin = '450px 0px',
}: ToolkitShaderCanvasProps) {
  const [pixelDensity] = useState(() =>
    typeof window !== 'undefined'
      ? Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1 : 1.15)
      : 1,
  );
  const [ready, setReady] = useState(false);
  const preset = SHADER_PRESETS[variant];

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <ShaderErrorBoundary onError={onUnavailable}>
      <div
        className={`h-full w-full transition-opacity duration-1000 ease-out ${
          ready ? preset.opacityClass : 'opacity-0'
        }`}
      >
        <ShaderGradientCanvas
          lazyLoad={true}
          threshold={0}
          rootMargin={rootMargin}
          pixelDensity={pixelDensity}
          fov={42}
          pointerEvents="none"
          powerPreference="low-power"
          className="h-full w-full pointer-events-none"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        >
          <CanvasActivityController animate={animate} />
          <ShaderGradient
            control="props"
            type="waterPlane"
            shader="defaults"
            animate={animate ? 'on' : 'off'}
            loop="off"
            uTime={preset.uTime}
            uSpeed={preset.uSpeed}
            uStrength={preset.uStrength}
            uDensity={preset.uDensity}
            uFrequency={preset.uFrequency}
            uAmplitude={0}
            positionX={0}
            positionY={0}
            positionZ={0}
            rotationX={preset.rotationX}
            rotationY={preset.rotationY}
            rotationZ={preset.rotationZ}
            cAzimuthAngle={180}
            cPolarAngle={90}
            cDistance={2.15}
            cameraZoom={1.3}
            color1={preset.color1}
            color2={preset.color2}
            color3={preset.color3}
            lightType="3d"
            brightness={preset.brightness}
            reflection={preset.reflection}
            grain="off"
            wireframe={false}
            enableTransition={false}
          />
        </ShaderGradientCanvas>
      </div>
    </ShaderErrorBoundary>
  );
}
