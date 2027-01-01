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
    vec2 center = vec2(.35+.21*cos(.35*uTime),.41+.07*sin(.47*uTime));
    float l = 1.0-length((uv-center)*vec2(.91,1.57)) - .37*max(0.0,uv.y-.46);
    vec3 c = mix(vec3(.008,.012,.037),vec3(.03,.11,.42),smoothstep(.1,.40,l));
    c = mix(c,vec3(.055,.24,1),smoothstep(.32,.58,l));
    c = mix(c,vec3(.34,.84,1),smoothstep(.55,.78,l));
    return mix(c,vec3(1,.99,.89),smoothstep(.70,.97,l));
}

void main() {
    vec2 uv = gl_FragCoord.xy/uResolution;
    float pitch = max(1.0,min(uResolution.x,uResolution.y)*uScale/8.0);
    vec2 p = (gl_FragCoord.xy-.5*uResolution)/pitch;
    p += .08*sin(4.0*p.yx + sin(2.1*p));
    float edge;
    vec2 seed;
    vec2 d = cell(p,edge,seed);
    float r = uRelief*smoothstep(1.5,5.0,pitch);
    vec2 offset = .32*(seed-.5) - .057*d;
    vec3 c = lightField(uv + r*offset);
    float seam = 1.0-smoothstep(.0,.018+.8/pitch,edge);
    c *= 1.0 + r*(.30*(seed.x-.5) - .15*seam);
    c += r*seam*vec3(.13,.22,.33)*(.17+seed.y*seed.y);
    fragColor = vec4(c,1);
}
