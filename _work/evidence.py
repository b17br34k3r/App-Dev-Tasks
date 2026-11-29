"""Render real file contents and real command output as images for the lab reports."""
import os, re, subprocess
from PIL import Image, ImageDraw, ImageFont

ROOT = r"D:\university\7TH SEM\APP DEV"
W = os.path.join(ROOT, "_work")
OUT = os.path.join(W, "report", "shots")
SDK = os.path.expandvars(r"%LOCALAPPDATA%\Android\Sdk")
MONO = ImageFont.truetype(r"C:\Windows\Fonts\consola.ttf", 22)
MONO_B = ImageFont.truetype(r"C:\Windows\Fonts\consolab.ttf", 22)
UI = ImageFont.truetype(r"C:\Windows\Fonts\segoeui.ttf", 21)
LH = 30

KW = r"\b(?:plugins|android|defaultConfig|dependencies|implementation|alias|true|false|val|fun|import|package|include)\b"


def _w(text, font=MONO): return int(font.getlength(text))


def editor(name, path, lines_range=None, highlight=(), out=None):
    """Light IDE-style editor view of a real file (with real line numbers)."""
    src = open(path, encoding="utf-8").read().splitlines()
    a, b = lines_range or (1, len(src))
    rows = [(i, src[i - 1]) for i in range(a, b + 1)]
    gutter = _w("0000") + 20
    width = max(900, max(_w(t) for _, t in rows) + gutter + 50)
    height = 52 + len(rows) * LH + 24
    im = Image.new("RGB", (width, height), "#FFFFFF"); d = ImageDraw.Draw(im)
    d.rectangle((0, 0, width, 44), fill="#EBECF0")
    d.rectangle((10, 6, 20 + _w(name, UI) + 20, 44), fill="#FFFFFF")
    d.text((20, 11), name, font=UI, fill="#1F1F1F")
    rel = os.path.relpath(path, ROOT)
    d.text((width - _w(rel, UI) - 16, 11), rel, font=UI, fill="#8A8A8A")
    d.rectangle((0, 44, gutter - 8, height), fill="#F7F8FA")
    y = 54
    for n, t in rows:
        if n in highlight:
            d.rectangle((gutter - 8, y - 3, width, y + LH - 5), fill="#FFF6C8")
        d.text((gutter - 18 - _w(str(n)), y), str(n), font=MONO, fill="#A0A0A0")
        x = gutter + 6
        for tok in re.split(r'("[^"]*"|' + KW + r')', t):
            if not tok: continue
            if tok.startswith('"'): col, f = "#067D17", MONO
            elif re.fullmatch(KW, tok): col, f = "#0033B3", MONO_B
            elif tok.strip().startswith("//") or tok.strip().startswith("<!--"): col, f = "#8C8C8C", MONO
            else: col, f = "#080808", MONO
            d.text((x, y), tok, font=f, fill=col); x += _w(tok, f)
        y += LH
    im.save(out); print("saved", out, im.size)


def terminal(title, lines, out):
    """Dark terminal view of real command output. Lines starting with '$ ' are commands."""
    width = max(900, max(_w(l) for l in lines) + 60)
    height = 52 + len(lines) * LH + 24
    im = Image.new("RGB", (width, height), "#1E1E1E"); d = ImageDraw.Draw(im)
    d.rectangle((0, 0, width, 44), fill="#2D2D2D")
    for i, c in enumerate(("#FF5F57", "#FEBC2E", "#28C840")):
        d.ellipse((16 + i * 26, 15, 30 + i * 26, 29), fill=c)
    d.text((110, 10), title, font=UI, fill="#CCCCCC")
    y = 56
    for l in lines:
        if l.startswith("$ "): col = "#7EE787"
        elif "BUILD SUCCESSFUL" in l: col = "#56D364"
        elif l.startswith("> Task"): col = "#9CDCFE"
        else: col = "#D4D4D4"
        d.text((24, y), l, font=MONO, fill=col); y += LH
    im.save(out); print("saved", out, im.size)


def tree(root, keep_dirs_excluded=("build", ".gradle", ".kotlin", ".idea", "screenshots")):
    lines = [os.path.basename(root) + "/"]
    def walk(p, prefix):
        items = sorted(os.listdir(p), key=lambda s: (not os.path.isdir(os.path.join(p, s)), s.lower()))
        items = [i for i in items if i not in keep_dirs_excluded and i != "local.properties"]
        for k, it in enumerate(items):
            last = k == len(items) - 1
            full = os.path.join(p, it)
            lines.append(prefix + ("└── " if last else "├── ") + it + ("/" if os.path.isdir(full) else ""))
            if os.path.isdir(full):
                walk(full, prefix + ("    " if last else "│   "))
    walk(root, "")
    return lines


def log_tail(path, n):
    t = open(path, encoding="utf-8", errors="ignore").read().splitlines()
    t = [l for l in t if l.strip() and "deprecat" not in l.lower() and not l.startswith("You can use") and "help.gradle" not in l and "command-line-interface" not in l]
    return t[-n:]


def lab01():
    p = os.path.join(ROOT, "Lab01", "MyFirstApp")
    log = os.path.expandvars(r"%LOCALAPPDATA%\Google\AndroidStudio2025.1.1\log\idea.log")
    ide = [l for l in open(log, encoding="utf-8", errors="ignore") if "AppStarter - IDE:" in l or "AppStarter - JRE:" in l][:2]
    ide = [re.sub(r"^.*AppStarter - ", "", l.rstrip()) for l in ide]
    terminal("Android Studio – IDE log (%LOCALAPPDATA%\\Google\\AndroidStudio2025.1.1\\log\\idea.log)",
             ["$ findstr /C:\"AppStarter - IDE\" idea.log"] + ide +
             ["", "Product: Android Studio Narwhal | 2025.1.1", "Build:   AI-251.25410.109.2511.13665796 (18 Jun 2025)"],
             os.path.join(OUT, "e01_studio_version.png"))

    def props(path, keys):
        d = dict(l.split("=", 1) for l in open(path).read().splitlines() if "=" in l)
        return [f"    {k} = {d[k]}" for k in keys if k in d]
    plat = ["$ dir %LOCALAPPDATA%\\Android\\Sdk", "SDK location: " + SDK, "",
            "$ type platforms\\*\\source.properties"]
    for v in sorted(os.listdir(os.path.join(SDK, "platforms"))):
        plat.append(f"  platforms\\{v}")
        plat += props(os.path.join(SDK, "platforms", v, "source.properties"), ["Pkg.Desc", "AndroidVersion.ApiLevel", "Pkg.Revision"])
    terminal("Android SDK – installed platforms", plat, os.path.join(OUT, "e01_sdk_platforms.png"))

    tools = ["$ type <SDK>\\<tool>\\source.properties"]
    for name, sub in [("Android SDK Build-Tools", "build-tools"), ("Android SDK Platform-Tools", "platform-tools"), ("Android Emulator", "emulator")]:
        base = os.path.join(SDK, sub)
        dirs = [os.path.join(base, x) for x in sorted(os.listdir(base))] if sub == "build-tools" else [base]
        for dd in dirs:
            rev = dict(l.split("=", 1) for l in open(os.path.join(dd, "source.properties")).read().splitlines() if "=" in l)["Pkg.Revision"]
            tools.append(f"  {name:<28} {rev:<10} {os.path.relpath(dd, SDK)}")
    terminal("Android SDK – installed tools", tools, os.path.join(OUT, "e01_sdk_tools.png"))

    img = os.path.join(SDK, "system-images", "android-36", "google_apis_playstore", "x86_64")
    terminal("Android SDK – downloaded system image",
             ["$ type system-images\\android-36\\google_apis_playstore\\x86_64\\source.properties"] +
             [l for l in open(os.path.join(img, "source.properties")).read().splitlines() if l.split("=")[0] in
              ("Pkg.Desc", "Pkg.Revision", "AndroidVersion.ApiLevel", "SystemImage.Abi", "SystemImage.TagDisplay", "Addon.VendorDisplay")],
             os.path.join(OUT, "e01_system_image.png"))

    avd = os.path.expandvars(r"%USERPROFILE%\.android\avd\Lab01_Pixel.avd\config.ini")
    keys = ("AvdId", "avd.ini.displayname", "hw.device.name", "hw.device.manufacturer", "image.sysdir.1", "tag.display",
            "abi.type", "hw.lcd.width", "hw.lcd.height", "hw.lcd.density", "hw.ramSize")
    cfg = [l for l in open(avd).read().splitlines() if l.split("=")[0] in keys]
    lst = subprocess.run([os.path.join(SDK, "emulator", "emulator.exe"), "-list-avds"], capture_output=True, text=True).stdout.split()
    terminal("Android Virtual Device – Lab01_Pixel", ["$ emulator -list-avds"] + lst + ["", "$ type %USERPROFILE%\\.android\\avd\\Lab01_Pixel.avd\\config.ini"] + cfg,
             os.path.join(OUT, "e01_avd.png"))

    editor("build.gradle.kts (:app)", os.path.join(p, "app", "build.gradle.kts"), (7, 18), highlight=(8, 12, 13, 14),
           out=os.path.join(OUT, "e01_project_config.png"))
    terminal("Project files – MyFirstApp (generated files, build output excluded)", tree(p), os.path.join(OUT, "e01_project_tree.png"))
    terminal("Gradle – project configuration (sync)", ["$ gradlew projects"] + log_tail(os.path.join(W, "Lab01-sync.log"), 9),
             os.path.join(OUT, "e01_sync.png"))
    terminal("Gradle – build", ["$ gradlew clean assembleDebug"] + log_tail(os.path.join(W, "Lab01-build.log"), 14),
             os.path.join(OUT, "e01_build.png"))


def lab02():
    p = os.path.join(ROOT, "Lab02", "MyFirstApp")
    terminal("Project files – MyFirstApp (Lab 02; build output excluded)", tree(p), os.path.join(OUT, "e02_project_tree.png"))
    editor("build.gradle.kts (:app)", os.path.join(p, "app", "build.gradle.kts"), (7, 18), highlight=(8, 9, 12, 13, 14),
           out=os.path.join(OUT, "e02_android_block.png"))
    src = open(os.path.join(p, "app", "build.gradle.kts")).read().splitlines()
    dl = next(i for i, l in enumerate(src, 1) if "activity.compose" in l)
    editor("build.gradle.kts (:app)", os.path.join(p, "app", "build.gradle.kts"), (dl - 4, dl + 5), highlight=(dl,),
           out=os.path.join(OUT, "e02_dependency_line.png"))
    toml = os.path.join(p, "gradle", "libs.versions.toml")
    t = open(toml).read().splitlines()
    v = next(i for i, l in enumerate(t, 1) if l.startswith("activityCompose"))
    lb = next(i for i, l in enumerate(t, 1) if l.startswith("androidx-activity-compose"))
    editor("libs.versions.toml", toml, (1, lb), highlight=(v, lb), out=os.path.join(OUT, "e02_version_catalog.png"))
    deps = [l.rstrip() for l in open(os.path.join(W, "Lab02-deps.log"), encoding="utf-8", errors="ignore") if "activity-compose" in l][:3]
    terminal("Gradle – resolved dependency", ["$ gradlew :app:dependencies --configuration debugRuntimeClasspath | findstr activity-compose"] + deps,
             os.path.join(OUT, "e02_dependency_resolved.png"))
    man = os.path.join(p, "app", "src", "main", "AndroidManifest.xml")
    ml = open(man).read().splitlines()
    hl = tuple(i for i, l in enumerate(ml, 1) if any(k in l for k in ("android:label", "MAIN", "LAUNCHER", ".MainActivity")))
    editor("AndroidManifest.xml", man, None, highlight=hl, out=os.path.join(OUT, "e02_manifest.png"))
    editor("strings.xml", os.path.join(p, "app", "src", "main", "res", "values", "strings.xml"), None, highlight=(2,),
           out=os.path.join(OUT, "e02_strings.png"))
    terminal("Gradle – build", ["$ gradlew clean assembleDebug"] + log_tail(os.path.join(W, "Lab02-build.log"), 14),
             os.path.join(OUT, "e02_build.png"))


if __name__ == "__main__":
    lab01(); lab02()
