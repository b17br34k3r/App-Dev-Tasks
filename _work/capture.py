"""Install each lab build on the emulator and capture the screenshots used in the reports."""
import os, re, subprocess, sys, time
from PIL import Image, ImageChops

ADB = os.path.expandvars(r"%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe")
LABS = r"D:\university\7TH SEM\APP DEV"
SP = os.path.dirname(os.path.abspath(__file__))
SHOTS = os.path.join(SP, "report", "shots")
L3SHOTS = os.path.join(LABS, "Lab03", "MyFirstApp", "screenshots")
os.makedirs(SHOTS, exist_ok=True); os.makedirs(L3SHOTS, exist_ok=True)
APK = r"app\build\outputs\apk\debug\app-debug.apk"


def adb(*a, out=False):
    r = subprocess.run([ADB, *a], capture_output=True, timeout=90)
    if r.returncode != 0:
        print("adb", a, r.stderr.decode(errors="ignore"))
    return r.stdout if out else None


def sh(cmd): return adb("shell", cmd, out=True).decode(errors="ignore")


def shot(path, crop=None):
    png = adb("exec-out", "screencap", "-p", out=True)
    open(path, "wb").write(png)
    im = Image.open(path)
    if crop == "content":            # trim the grey backdrop used by the preview-capture build
        bg = Image.new(im.mode, im.size, (128, 128, 128, 255) if im.mode == "RGBA" else (128, 128, 128))
        bbox = ImageChops.difference(im, bg).convert("L").point(lambda v: 255 if v > 12 else 0).getbbox()
        if bbox:
            im = im.crop((bbox[0] - 2, bbox[1] - 2, bbox[2] + 2, bbox[3] + 2))
    im.convert("RGB").save(path)
    print("saved", path, im.size)


def nodes():
    sh("uiautomator dump /sdcard/ui.xml >/dev/null")
    xml = sh("cat /sdcard/ui.xml")
    res = []
    for m in re.finditer(r'<node [^>]*>', xml):
        n = m.group(0)
        g = lambda k: (re.search(k + r'="([^"]*)"', n) or [None, ""])[1]
        b = list(map(int, re.findall(r"\d+", g("bounds"))))
        res.append({"text": g("text"), "desc": g("content-desc"), "cls": g("class"), "b": b})
    return res


def find(label, idx=0):
    for _ in range(4):
        hits = [n for n in nodes() if label in (n["text"], n["desc"]) and len(n["b"]) == 4]
        if len(hits) > idx:
            break
        time.sleep(1.5)
    if len(hits) <= idx:
        raise SystemExit(f"not found: {label}")
    return hits[idx]


def tap_node(n):
    x1, y1, x2, y2 = n["b"]; sh(f"input tap {(x1 + x2) // 2} {(y1 + y2) // 2}"); time.sleep(0.8)


def tap(label, idx=0): tap_node(find(label, idx))


def hide_kb():
    if "mInputShown=true" in sh("dumpsys input_method"):
        sh("input keyevent KEYCODE_BACK"); time.sleep(0.8)


def scroll_top():
    hide_kb()
    for _ in range(3): sh("input swipe 540 500 540 1900 250")
    time.sleep(0.8)


def scroll_to(label, tries=8):
    hide_kb()
    for _ in range(tries):
        hits = [n for n in nodes() if label in (n["text"], n["desc"])]
        if hits and 250 < hits[0]["b"][1] < 2260:
            return hits[0]
        sh("input swipe 540 1500 540 700 400"); time.sleep(0.8)
    raise SystemExit(f"could not scroll to {label}")


def type_into(field_label, text):
    tap(field_label)
    if text:
        sh("input text " + text.replace(" ", "%s"))
    time.sleep(0.5)


def launch(pkg, extra=""):
    sh(f"am force-stop {pkg}")
    sh(f"am start -W -n {pkg}/com.example.myfirstapp.MainActivity {extra}")
    time.sleep(2.5); hide_kb()


def install(lab_dir):
    print("install", lab_dir); adb("install", "-r", os.path.join(lab_dir, APK))


def run_lab01():
    install(os.path.join(LABS, "Lab01", "MyFirstApp"))
    launch("com.example.myfirstapp"); shot(os.path.join(SHOTS, "lab01_app.png"))


def run_lab02():
    install(os.path.join(LABS, "Lab02", "MyFirstApp"))
    launch("com.example.myfirstapp"); shot(os.path.join(SHOTS, "lab02_app.png"))
    # launcher label: open the app drawer and search for the app
    sh("input keyevent KEYCODE_HOME"); time.sleep(1.5)
    sh("input swipe 540 1900 540 500 300"); time.sleep(2)
    sh("input text Campus"); time.sleep(2.5)
    shot(os.path.join(SHOTS, "lab02_launcher.png"))
    sh("input keyevent KEYCODE_HOME"); time.sleep(1)
    # preview captures (separate package, so the real app stays installed)
    install(os.path.join(SP, "lab02shots"))
    for name, f in [("summary", "lab02_summary"), ("normal", "lab02_normal"), ("narrow", "lab02_narrow"),
                    ("dark", "lab02_dark"), ("modifier", "lab02_modifier")]:
        launch("com.example.myfirstapp.shots", f"--es screen {name}")
        shot(os.path.join(SHOTS, f + ".png"), crop="content")


def run_lab03():
    install(os.path.join(LABS, "Lab03", "MyFirstApp"))
    pkg = "com.example.myfirstapp"
    o = lambda n: os.path.join(L3SHOTS, n)
    launch(pkg); shot(o("01_empty_form.png"))
    # empty submission -> validation messages
    scroll_to("Register"); tap("Register"); time.sleep(1)
    scroll_top()
    shot(o("02_empty_submit_errors.png"))
    # whitespace-only name is still rejected
    type_into("Full name", "   "); hide_kb()
    shot(o("03_whitespace_name_error.png"))
    # fill the form
    launch(pkg)
    type_into("Full name", "Muhammad Abdullah Ashir")
    type_into("Roll number", "2023-se-39")
    type_into("Email", "student@example.com")
    hide_kb()
    shot(o("04_text_fields_filled.png"))
    tap("Select programme"); time.sleep(1); shot(o("05_programme_dropdown_open.png"))
    tap("Software Engineering Technology"); time.sleep(1)
    tap("On campus"); tap("Online")      # exclusive: Online replaces On campus
    tap("Mobile Development"); tap("Software Testing")
    scroll_to("Receive course updates"); tap("Receive course updates")
    shot(o("06_selections.png"))
    # slider endpoints: drag fully right then fully left
    sl = [n for n in nodes() if "SeekBar" in n["cls"] or "Slider" in n["cls"] or n["text"].startswith("Weekly")]
    scroll_to("Register")
    lab = find(next(n["text"] for n in nodes() if n["text"].startswith("Weekly study hours")))
    y = lab["b"][3] + 70
    sh(f"input swipe 80 {y} 1020 {y} 600"); time.sleep(0.5); sh(f"input tap 1032 {y}"); time.sleep(1); shot(o("07_slider_max_20.png"))
    sh(f"input swipe 1000 {y} 60 {y} 400"); time.sleep(0.5); sh(f"input tap 50 {y}"); time.sleep(1); shot(o("08_slider_min_0.png"))
    sh(f"input swipe 80 {y} 600 {y} 600"); time.sleep(1)
    tap("Register"); time.sleep(1); scroll_to("Registration form completed successfully")
    shot(o("09_valid_submission_success.png"))
    # editing after success hides the message
    scroll_top()
    tap("Web Development") if any(n["text"] == "Web Development" for n in nodes()) else None
    scroll_to("Register"); shot(o("10_edit_after_success_hides_message.png"))
    tap("Reset"); time.sleep(1)
    scroll_top()
    shot(o("11_after_reset.png"))


if __name__ == "__main__":
    for step in sys.argv[1:] or ["lab01", "lab02", "lab03"]:
        globals()["run_" + step]()
