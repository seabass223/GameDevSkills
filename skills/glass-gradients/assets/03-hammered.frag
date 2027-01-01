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

// The nearest seed gives a local lens coordinate. The runner-up locates seams.
vec2 cell(vec2 p, out float seam, out vec2 seed) {
    vec2 f = fract(p), offset = vec2(0);
    float first = 10.0, second = 10.0;
    seed = vec2(0);
    for (int y = -1; y <= 1; ++y) {
        for (int x = -1; x <= 1; ++x) {
            vec2 k = vec2(x,y), id = floor(p) + k;
            vec3 q = fract(id.xyx * vec3(.173, .191, .217));
            q += dot(q, q.zxy + 27.13);
            vec2 jitter = fract(q.xy * (q.zx + q.yz));
            vec2 d = f - k - mix(vec2(.14), vec2(.86), jitter);
            float r2 = dot(d,d);
            if (r2 < first) {
                second = first;
                first = r2;
                offset = d;
                seed = jitter;
            } else {
                second = min(second, r2);
            }
        }
    }
    seam = sqrt(second) - sqrt(first);
    return offset;
}

vec3 lightField(vec2 uv) {
    float sky = uv.y + .10*sin(4.1*uv.x - .3*uTime);
    vec3 c = mix(vec3(.65,.93,1), vec3(.13,.53,.97), smoothstep(.24,.79,sky));
    c = mix(c,vec3(.025,.10,.28), smoothstep(.66,1.05,sky));
    float flare = length((uv - vec2(.69,.34 + .15*cos(.33*uTime)))*vec2(.82,1.6));
    c = mix(c,vec3(1,.98,.88),1.0-smoothstep(.01,.44,flare));
    float pool = length((uv - vec2(.24,.05))*vec2(.72,1.25));
    return mix(c,vec3(.025,.23,.59),1.0-smoothstep(.025,.28,pool));
}

void main() {
    vec2 uv = gl_FragCoord.xy/uResolution;
    float stepPx = max(1.0,min(uResolution.x,uResolution.y)*uScale/12.0);
    vec2 p = gl_FragCoord.xy/stepPx;
    p += .11*sin(1.8*p.yx + .31*sin(3.7*p));
    float edge;
    vec2 seed;
    vec2 d = cell(p,edge,seed);
    float r = uRelief*smoothstep(1.0,4.0,stepPx);
    vec2 bend = d*(.068 + .10*dot(d,d)) + .046*(seed-.5);
    vec3 c = lightField(uv + r*bend);
    float shadow = (1.0-smoothstep(0.0,.21,edge))*.19;
    float glint = exp(-28.0*dot(d+vec2(.19,-.16),d+vec2(.19,-.16)));
    c *= 1.0 + r*(dot(d,vec2(-.22,.24)) - shadow);
    c += r*(.14*glint + .045*seed.y);
    fragColor = vec4(c,1);
}
