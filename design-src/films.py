"""Render the portfolio films from the original Three.js sets.

Requires the sibling design-lab checkout, Playwright with Chromium, and ffmpeg.
Use --dark for the graphite studio and --proof for preview frames.
Pass --mobile for the square phone compositions and their matching posters.
Set RENDER_DIR to stage a complete export outside the site.
Pass --only rep,kas to render some films, and --wide-shadow for the old phone floor shadow.
"""

import os
import sys
import tempfile
from base64 import b64decode
from pathlib import Path
from subprocess import PIPE, Popen

from playwright.sync_api import sync_playwright

site = Path(__file__).resolve().parents[1]
lab = site.parent / "design-lab"
base = lab / "process/explorations"
assets = lab / "src/explorations/img"
proof = "--proof" in sys.argv
dark = "--dark" in sys.argv
mobile = "--mobile" in sys.argv
wide_shadow = "--wide-shadow" in sys.argv
only = next((a.split("=", 1)[1].split(",") for a in sys.argv if a.startswith("--only=")), None)
default = Path(tempfile.gettempdir()) / "pf-films" if proof else site / "public/images/work"
out = Path(os.getenv("RENDER_DIR", default))
out.mkdir(exist_ok=True, parents=True)
width = 480 if proof else (800 if mobile else 1280)
height = width if mobile else width * 3 // 4
fps = 30
duration = 6

# Keep the midpoint of the original orbit. Shorter paths leave the screens
# at the same scale while the lighting and reflections follow the devices.
motion = """
    const wide = id === 8;
    const square = st.w === st.h;
    const orbit = square ? (wide ? .15 : .43) : (wide ? .22 : .64);
    const travel = square ? (wide ? .18 : .52) : (wide ? .24 : .70);
    const d = square ? (wide ? 3.39 : 3.09) : (wide ? 3.43 : 3.23);
    camera.position.set(
      -.31 + .45 * orbit * sway,
      .68 + .18 * orbit * Math.cos(a),
      d - .075 - .15 * orbit * (move - .5)
    );
    camera.lookAt(wide ? .03 : 0, square ? .462 : .468, 0);
    const slide = .5 + travel * (move - .5);
    const blend = (from, to) => S.seg(t / dur, from, to, S.ease.sine);
    set.items.forEach((v, i) => {
      const base = slabs[i];
      v.g.rotation.y = base.rot[1] + (i ? -.17 : .29) * slide - .06 * travel * sway;
      v.g.position.x = base.pos[0] + (i ? -1 : 1) * (.024 + .033 * slide);
      if (!base.b) return;
      v.push = wide
        ? blend(.21, .26) * (1 - blend(.74, .79))
        : blend(.18 + .07*i, .29 + .07*i) * (1 - blend(.69 + .05*i, .8 + .05*i));
    });
"""


def dark_studio(src):
    # Linear light for #101114. A narrow pool of bounced light separates the
    # devices from the floor. Keep the screen textures in their original colours.
    changes = [
        ("return vec3(1.65);", "return vec3(.00518,.00561,.007);"),
        ("s.glow = i === 0 ? 1.12 : 1.04;", "s.glow = i === 0 ? .81 : .70;"),
        ("#d1d2d7", "#a9b3c4"),
        ("uC*.15", "uC*.04"),
        (".16+.51*smoothstep(-.6,.56,d.y)+.22*cos(8.*d.x+phase)",
         ".065+.36*smoothstep(-.6,.56,d.y)+.11*cos(8.*d.x+phase)"),
        ("vec3 base=mix(cove(),vec3(.95)*exp(-occlusion*fade),smoothstep(.0,.09,occlusion));",
         """float pool=exp(-sq(vW.x/.78)-sq(vW.z/.58));
          vec3 base=(cove()+vec3(.032,.042,.054)*pool)*exp(-occlusion*3.0*fade);"""),
        ("reflection,.46*exp(-t*1.6)", "reflection,.21*exp(-t*2.7)"),
    ]
    for source, replacement in changes:
        if source not in src:
            raise ValueError(f"Missing studio setting: {source}")
        src = src.replace(source, replacement)
    return src


def phone_shadow(src):
    # The phones' cast shadow ran past the frame edges. Keep it short and close
    # to the devices so the whole shadow stays inside the film at every size.
    changes = [
        ("float shadow=exp(-sq((offset.z+.33*key)/(.085+.44*key))-sq(key*1.58));",
         "float shadow=exp(-sq((offset.z+.22*key)/(.065+.22*key))-sq(key*4.6));"),
        ("+.20*exp(-dist*7.)", "+.15*exp(-dist*12.)"),
    ]
    for source, replacement in changes:
        if source not in src:
            raise ValueError(f"Missing shadow setting: {source}")
        src = src.replace(source, replacement)
    return src


current = {"num": 0}


def serve(route):
    key = route.request.url.split("http://films/")[1]
    if not key:
        return route.fulfill(
            content_type="text/html",
            body="""<script type="importmap">{"imports":{"three":"/r9/vendor/three/build/three.module.js"}}</script>
<body><script type=module>
import * as S from '/r9/studio.js';
import set from '/set.js';
window.setup=async (id,w,h)=>{
 const st=new S.Studio(w,h), film=await set(S,st,id,'hero');
 window.capture=(phase,n,type)=>{
 st.frame(film,phase*film.duration,{samples:n, shutter:1/54});
 return st.canvas.toDataURL('image/'+type,.98).split(',')[1]
 }
}
</script>""",
        )
    if key == "set.js":
        src = (base / "round-12/studio/stage.js").read_text()
        if current["num"] != 8 and not wide_shadow:
            src = phone_shadow(src)
        if dark:
            src = dark_studio(src)
        src = src.replace(
            "const slabs = setups[id];",
            "const slabs = setups[id]; if (id === 8) slabs[0].mode = 'fade';",
        )
        if mobile:
            src = src.replace("0.21, 0.23, -0.48", "0.17, 0.23, -0.43")
            src = src.replace("-0.29, -0.45, -0.48", "-0.25, -0.45, -0.44")
            src = src.replace(".46*exp(-t*1.6)", ".34*exp(-t*2.9)")
            src = src.replace(".21*exp(-t*2.7)", ".18*exp(-t*3.1)")
        src = src[: src.index("    const compact")] + motion + src[src.index("    set.L[0]") :]
        return route.fulfill(body=src, content_type="text/javascript")
    for prefix, root in [("r9/", base / "round-9/studio"), ("img/", assets)]:
        file = (root / key.removeprefix(prefix)).resolve()
        if key.startswith(prefix) and root in file.parents and file.is_file():
            return route.fulfill(
                path=file,
                content_type="text/javascript"
                if file.suffix == ".js"
                else "image/webp",
            )
    route.abort()


with sync_playwright() as pw:
    chrome = next(
        Path.home().glob(
            "Library/Caches/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell"
        ),
        None,
    )
    browser = pw.chromium.launch(
        executable_path=chrome,
        args=["--enable-gpu", "--use-angle=metal", "--enable-unsafe-swiftshader"],
    )
    for name, num in [("strive", 8), ("rep", 9), ("kas", 7)]:
        if only and name not in only:
            continue
        current["num"] = num
        if dark:
            name += "-dark"
        if mobile:
            name += "-small"
        p = browser.new_page()
        p.on("pageerror", lambda e: print(e))
        p.route("http://films/**", serve)
        p.goto("http://films/")
        p.evaluate("([id,w,h])=>setup(id,w,h)", [num, width, height])

        def frame(t, n, fmt="jpeg", page=p):
            return b64decode(page.evaluate("([t,n,fmt])=>capture(t,n,fmt)", [t, n, fmt]))

        if proof:
            for i in range(12):
                (out / f"{name}-{i}.jpg").write_bytes(frame(i / 12, 6))
        else:
            (out / f"{name}.webp").write_bytes(frame(0, 24, "webp"))
            cmd = [
                "ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(fps),
                "-vcodec", "png" if dark else "mjpeg", "-i", "-",
            ]
            crf = 21 if mobile else 16
            cmd.extend([
                "-c:v", "libx264", "-preset", "slow", "-crf", str(crf),
                "-vf", f"scale={width}:-2:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p",
                "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
                "-movflags", "+faststart", "-an", out / f"{name}.mp4",
            ])
            with Popen(cmd, stdin=PIPE) as ff:
                for i in range(fps * duration):
                    ff.stdin.write(frame(i / (fps * duration), 12, "png" if dark else "jpeg"))
                    if i % 45 == 0:
                        print(name, i, flush=True)
            assert ff.returncode == 0
        p.close()
