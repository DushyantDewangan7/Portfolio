// Earth uses textured day + night, with smooth terminator and Fresnel atmosphere.

export const earthVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vViewDir = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

export const earthFragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  uniform sampler2D uDayMap;
  uniform sampler2D uNightMap;
  uniform vec3 uSunDir;

  void main() {
    vec3 day = texture2D(uDayMap, vUv).rgb;
    vec3 night = texture2D(uNightMap, vUv).rgb;

    float ndotl = dot(normalize(vNormal), normalize(uSunDir));
    float terminator = smoothstep(-0.06, 0.18, ndotl);

    vec3 lit = day * (0.05 + 0.95 * terminator);
    // Night lights brighten only on the unlit hemisphere.
    float nightFactor = 1.0 - terminator;
    lit += night * nightFactor * 1.4;

    // Specular highlight over oceans (ocean = low red channel in day map).
    float oceanMask = 1.0 - smoothstep(0.18, 0.28, day.r);
    vec3 h = normalize(normalize(uSunDir) + vViewDir);
    float spec = pow(max(dot(normalize(vNormal), h), 0.0), 80.0) * oceanMask * terminator;
    lit += spec * vec3(1.0, 0.95, 0.85) * 0.75;

    gl_FragColor = vec4(lit, 1.0);
  }
`;

export const atmosphereVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vViewDir = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

export const atmosphereFragment = /* glsl */ `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    float rim = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewDir)), 0.0), 3.5);
    gl_FragColor = vec4(vec3(0.3, 0.6, 1.0), rim * 0.6);
  }
`;

export const cloudVertex = earthVertex;

export const cloudFragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  varying vec3 vNormal;
  uniform sampler2D uCloudMap;
  uniform vec3 uSunDir;
  uniform float uTime;

  void main() {
    // Clouds gently drift sideways over time.
    vec2 uv = vec2(vUv.x + uTime * 0.005, vUv.y);
    float c = texture2D(uCloudMap, uv).r;
    float ndotl = clamp(dot(normalize(vNormal), normalize(uSunDir)), 0.0, 1.0);
    vec3 col = vec3(1.0) * (0.2 + 0.95 * ndotl);
    gl_FragColor = vec4(col, c * 0.7);
  }
`;
