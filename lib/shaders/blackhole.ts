// Accretion disk — tangential plasma streaks, Keplerian flow, Doppler asymmetry,
// temperature gradient, sharp inner-bright + outer-fade alpha.
export const diskVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vPos;
  void main() {
    vUv = uv;
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const diskFragment = /* glsl */ `
  precision highp float;
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vPos;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  void main() {
    float r = length(vPos.xy);
    float angle = atan(vPos.y, vPos.x);
    float radial = smoothstep(1.7, 7.0, r);

    // Streak the noise along the angular direction:
    // high frequency in angle, low frequency in radius → tangential plasma flow
    float streakAngle = angle * 8.0 + 4.0 / sqrt(max(r * 0.3, 0.001)) - uTime * 0.4;
    float streakRadius = r * 0.5;

    float n1 = noise(vec2(streakAngle, streakRadius));
    float n2 = noise(vec2(streakAngle * 2.0 + uTime * 0.2, streakRadius * 1.5)) * 0.5;
    float n3 = noise(vec2(streakAngle * 4.0, streakRadius * 2.0)) * 0.25;
    float n = n1 + n2 + n3;

    // Doppler asymmetry
    float doppler = 0.5 + 0.5 * sin(angle);
    doppler = pow(doppler, 1.5);

    // Temperature gradient — bright zone pushed closer to the hole
    vec3 hotCore  = vec3(1.0, 0.97, 0.88);
    vec3 orange   = vec3(1.0, 0.45, 0.08);
    vec3 deepRed  = vec3(0.35, 0.02, 0.0);

    vec3 color = mix(hotCore, orange, smoothstep(0.0, 0.25, radial));
    color = mix(color, deepRed, smoothstep(0.4, 0.95, radial));

    // Sharper inner-edge brightness, falls off fast
    float brightness = pow(1.0 - radial, 1.8) * 3.0;
    brightness *= 0.3 + n * 1.2;
    brightness *= 0.3 + doppler * 1.5;

    // Crisp edges; alpha modulated by noise so we see through gaps
    float alpha = smoothstep(0.0, 0.04, radial) * smoothstep(1.0, 0.6, radial);
    alpha *= 0.7 + n * 0.5;

    gl_FragColor = vec4(color * brightness, alpha);
  }
`;

// Half-torus arc — fades smoothly at both ends and across the tube
export const arcVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const arcFragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  void main() {
    float endFade = sin(vUv.x * 3.14159);
    float tubeFade = sin(vUv.y * 3.14159);
    vec3 color = vec3(1.0, 0.85, 0.5);
    gl_FragColor = vec4(color, endFade * tubeFade * 0.9);
  }
`;

// Thin Fresnel rim — replaces the torus photon ring. Glows only at the
// silhouette edge from any viewing angle, so it always reads as a clean outline.
export const rimVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const rimFragment = /* glsl */ `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    float rim = 1.0 - abs(dot(normalize(vNormal), normalize(vViewDir)));
    rim = pow(rim, 8.0);
    vec3 color = vec3(1.0, 0.85, 0.6);
    gl_FragColor = vec4(color * rim * 3.0, rim);
  }
`;
