import * as THREE from "three";

export interface CoralXrayUniforms {
  [uniform: string]: THREE.IUniform<unknown>;
  uCenterColor: THREE.IUniform<THREE.Color>;
  uEdgeColor: THREE.IUniform<THREE.Color>;
  uFadeColor: THREE.IUniform<THREE.Color>;
  uFadeStart: THREE.IUniform<number>;
  uFadeEnd: THREE.IUniform<number>;
  uTime: THREE.IUniform<number>;
  uOpacity: THREE.IUniform<number>;
}

const VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying float vWorldY;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vec4 mvPos = viewMatrix * worldPos;

    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    vWorldY = worldPos.y;

    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uCenterColor;
  uniform vec3 uEdgeColor;
  uniform vec3 uFadeColor;
  uniform float uFadeStart;
  uniform float uFadeEnd;
  uniform float uTime;
  uniform float uOpacity;

  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying float vWorldY;

  void main() {
    float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 2.2);
    float pulse = 0.04 * sin(uTime * 1.4 + vWorldY * 2.2);

    vec3 scanColor = mix(uCenterColor, uEdgeColor, clamp(fresnel + pulse, 0.0, 1.0));
    float baseFade = smoothstep(uFadeStart, uFadeEnd, vWorldY);
    float alpha = mix(0.22, 0.88, fresnel) * uOpacity * baseFade;

    vec3 finalColor = mix(uFadeColor, scanColor, smoothstep(0.0, 0.35, baseFade));
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export function createCoralXrayMaterial(options?: {
  fadeStart?: number;
  fadeEnd?: number;
  opacity?: number;
}): THREE.ShaderMaterial {
  const uniforms: CoralXrayUniforms = {
    uCenterColor: { value: new THREE.Color("#e88a84") },
    uEdgeColor: { value: new THREE.Color("#b42c3c") },
    uFadeColor: { value: new THREE.Color("#fdfbf9") },
    uFadeStart: { value: options?.fadeStart ?? -1.15 },
    uFadeEnd: { value: options?.fadeEnd ?? -0.45 },
    uTime: { value: 0 },
    uOpacity: { value: options?.opacity ?? 0.92 },
  };

  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    blending: THREE.NormalBlending,
  });
}
