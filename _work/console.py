# usage: console.py <cmd> [<cmd> ...]   -- sends emulator console commands
import socket,sys,time,os
tok=open(os.path.expanduser("~/.emulator_console_auth_token")).read().strip()
s=socket.create_connection(("127.0.0.1",5554),timeout=10); s.recv(4096)
def cmd(c):
    s.sendall((c+"\r\n").encode()); time.sleep(0.4)
    try: return s.recv(65536).decode(errors="ignore").strip()
    except Exception as e: return str(e)
cmd("auth "+tok)
for c in sys.argv[1:]:
    if c.startswith("TAP "):
        _,x,y=c.split()
        print(cmd(f"event send EV_ABS:ABS_MT_TRACKING_ID:7 EV_ABS:ABS_MT_POSITION_X:{x} EV_ABS:ABS_MT_POSITION_Y:{y} EV_KEY:BTN_TOUCH:1 EV_SYN:SYN_REPORT:0"))
        print(cmd("event send EV_ABS:ABS_MT_TRACKING_ID:-1 EV_KEY:BTN_TOUCH:0 EV_SYN:SYN_REPORT:0"))
        time.sleep(1)
    else:
        print(c, "->", cmd(c))
s.close()
