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

vec3 lightField(vec2 uv) {
    float h = uv.y + .13*sin(uv.x*4.8 - .4*uTime + uv.y*2.6);
    vec3 c = mix(vec3(.012,.078,.16),vec3(.016,.35,.37),smoothstep(.12,.54,h));
    c = mix(c,vec3(.05,.75,.46),smoothstep(.43,.71,h));
    c = mix(c,vec3(.73,.94,.17),smoothstep(.63,.84,h));
    return mix(c,vec3(.99,1,.79),smoothstep(.75,1.04,h));
}

void main() {
    vec2 uv = gl_FragCoord.xy/uResolution;
    float pitch = max(1.0,min(uResolution.x,uResolution.y)*uScale/8.0);
    vec2 p = gl_FragCoord.xy/pitch;
    // Overlapping rows. Select the highest disk whose lower arc covers the pixel.
    float row = floor(p.y/.49);
    vec2 d = vec2(0);
    for (int j = 0; j <= 2; ++j) {
        float k = row + float(j);
        vec2 q = vec2(fract(p.x+.5*k)-.5, p.y-k*.49);
        if (dot(q,q)<.35) d = q;
    }
    float r = uRelief*smoothstep(1.5,6.0,pitch);
    float edge = .5916-length(d);
    float pearl = exp(-32.0*abs(edge-.038));
    float molten = .5+.5*sin(6.2*uv.x + 2.1*uv.y + .42*uTime);
    vec3 c = lightField(uv + r*(.14*d+.033*molten));
    float side = dot(d,vec2(-.59,-.44));
    c *= 1.0 + r*(side-.24*(1.0-smoothstep(.0,.03,edge)));
    c += r*vec3(.94,.81,.39)*(.16*pearl+.34*max(side,0.0))*(.25+molten);
    fragColor = vec4(c,1);
}
