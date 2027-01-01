#version 300 es
// SPDX-License-Identifier: Apache-2.0
// Visual inspiration: Areesha Fatima (@areeshhaa)
// https://x.com/areeshhaa/status/2137552043342701037
precision highp float;

uniform vec2 uResolution; // drawing buffer in pixels
uniform float uTime;      // seconds, freeze at 0 for a still
uniform float uScale;     // pattern size, 1 by default
uniform float uRelief;    // 0 for plain light, 1 for full glass
out vec4 fragColor;

float hash(vec2 p) {
    vec3 q = fract(p.xyx * vec3(0.1031, 0.11369, 0.13787));
    q += dot(q, q.yzx + 19.19);
    return fract((q.x + q.y) * q.z);
}

float noise2(vec2 p) {
    vec2 i = floor(p), w = fract(p);
    w = w*w*(3.0 - 2.0*w);
    return mix(mix(hash(i), hash(i + vec2(1,0)), w.x),
               mix(hash(i + vec2(0,1)), hash(i + 1.0), w.x), w.y);
}

vec3 lightField(vec2 uv) {
    vec2 v = uv - vec2(.84 + .23*sin(uTime*.23), .30);
    float l = 1.02 - length(v * vec2(.76,1.21)) - .27*v.y + .085*cos(7.0*uv.y + 3.2*uv.x);
    vec3 c = mix(vec3(.055,.10,.28), vec3(.11,.37,.85), smoothstep(-.08,.51,l));
    c = mix(c, vec3(.59,.84,1), smoothstep(.39,.72,l));
    c = mix(c, vec3(1,.96,.89), smoothstep(.64,.94,l));
    float warmth = length((uv - vec2(.58 + .11*cos(.4*uTime),-.11))*vec2(1,1.45));
    return mix(c,vec3(1,.48,.31),1.0 - smoothstep(.1,.46,warmth));
}

void main() {
    vec2 uv = gl_FragCoord.xy/uResolution;
    vec2 p = gl_FragCoord.xy / max(uScale,.01);
    // Stationary scattering keeps a still frame free of temporal sparkle.
    vec2 scatter = vec2(hash(floor(p)),hash(floor(p)+37.0)) - .5;
    float grain = noise2(p*.42) - .5;
    float cloud = noise2(p*.043) - .5;
    vec3 c = lightField(uv + uRelief * (.033*scatter + .024*cloud));
    c += uRelief * (.09*grain + .06*scatter.y + .042*cloud);
    fragColor = vec4(c,1);
}
