import json, os, sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import publish


def test_schedule_is_complete_and_times_never_repeat():
    s = json.loads(publish.SCHEDULE.read_text())
    assert len(s) == 138 and len({x["id"] for x in s}) == 138
    assert len({x["at"][11:16] for x in s}) == 138
    for x in s:
        assert (publish.ROOT / "media" / x["media"]).exists()
        if x["type"] == "video":
            assert (publish.ROOT / "media" / x["media_fb"]).exists()
        assert x["type"] == "story" or len(x["caption"]) <= 2200


def test_second_month_is_one_reel_a_day_on_both_accounts():
    m = [x for x in json.loads(publish.SCHEDULE.read_text()) if "-m2-" in x["id"]]
    days = [datetime.fromisoformat(x["at"]).date() for x in m]
    assert len(m) == 31 and all(b - a == timedelta(days=1) for a, b in zip(days, days[1:]))
    assert all("platforms" not in x for x in m)
    assert [x["id"][14:] for x in m if x["type"] != "reel"] == ["o-setup"]   # over 90 s
    assert all(x["caption"].count("#") <= 5 for x in m)
    old = [i for i, x in enumerate(m) if "-m2-o-" in x["id"]]
    assert old == list(range(2, 31, 3))            # an older tutorial every third day
    starts = [publish._snip(x["caption"]) for x in json.loads(publish.SCHEDULE.read_text()) if x["type"] in ("reel", "video")]
    assert len(set(starts)) == len(starts)          # the duplicate guard matches on these


def run(tmp_path, monkeypatch, items, env, fail=()):
    monkeypatch.setattr(publish, "SCHEDULE", tmp_path / "s.json")
    monkeypatch.setattr(publish, "STATE", tmp_path / "st.json")
    (tmp_path / "s.json").write_text(json.dumps(items))
    for k in ("IG_USER_ID", "IG_TOKEN", "FB_PAGE_ID", "FB_PAGE_TOKEN", "TG_BOT_TOKEN"):
        monkeypatch.delenv(k, raising=False)
    for k in env:
        monkeypatch.setenv(k, "x")
    calls = []
    def fake(plat):
        def f(item):
            calls.append((item["id"], plat))
            if plat in fail:
                raise RuntimeError("boom")
            return "1"
        return f
    monkeypatch.setattr(publish, "PLATFORMS", {p: (fake(p), v[1], v[2]) for p, v in publish.PLATFORMS.items()})
    monkeypatch.setattr(publish, "with_retries", lambda fn, item, label: fn(item))
    monkeypatch.setattr(publish, "call", lambda *a, **k: {"username": "test"})
    monkeypatch.setattr(publish, "already_live", lambda item, plat: False)
    code = publish.main()
    return code, calls, json.loads((tmp_path / "st.json").read_text()) if (tmp_path / "st.json").exists() else None


def item(i, delta):
    at = datetime.now(timezone.utc) + delta
    return {"id": i, "at": at.isoformat(timespec="seconds"), "type": "feed", "media": "m.jpg", "caption": "c"}

ALL = ("IG_USER_ID", "IG_TOKEN", "FB_PAGE_ID", "FB_PAGE_TOKEN")


def test_nothing_is_published_without_secrets(tmp_path, monkeypatch):
    code, calls, _ = run(tmp_path, monkeypatch, [item("a", -timedelta(minutes=5))], ())
    assert code == 0 and calls == []


def test_due_goes_to_both_future_waits_and_old_is_skipped(tmp_path, monkeypatch):
    items = [item("due", -timedelta(minutes=5)), item("future", timedelta(hours=1)), item("old", -timedelta(hours=13))]
    code, calls, st = run(tmp_path, monkeypatch, items, ALL)
    assert code == 0 and sorted(calls) == [("due", "fb"), ("due", "ig")]
    assert set(st["skipped"]) == {"old:fb", "old:ig"}


def test_one_platform_failing_does_not_repeat_the_other(tmp_path, monkeypatch):
    items = [item("due", -timedelta(minutes=5))]
    code, calls, st = run(tmp_path, monkeypatch, items, ALL, fail=("fb",))
    assert code == 1 and set(st["done"]) == {"due:ig"}
    (tmp_path / "s.json").write_text(json.dumps(items))
    calls2 = []
    monkeypatch.setattr(publish, "PLATFORMS", {p: ((lambda it, p=p: calls2.append(p) or "2"), v[1], v[2]) for p, v in publish.PLATFORMS.items()})
    assert publish.main() == 0 and calls2 == ["fb"]


def test_page_token_is_fetched_from_meta_token(monkeypatch):
    for k in ("IG_TOKEN", "FB_PAGE_TOKEN"):
        monkeypatch.delenv(k, raising=False)
    monkeypatch.setenv("META_TOKEN", "user")
    monkeypatch.setenv("FB_PAGE_ID", "123")
    seen = []
    monkeypatch.setattr(publish, "call", lambda url, params=None, method="POST", headers=None: seen.append((url, params)) or {"access_token": "page"})
    publish.resolve_tokens()
    assert os.environ["IG_TOKEN"] == os.environ["FB_PAGE_TOKEN"] == "page"
    assert seen[0][0].endswith("/123") and seen[0][1]["access_token"] == "user"


def test_an_item_already_on_the_platform_is_not_published_again(tmp_path, monkeypatch):
    items = [item("dup", -timedelta(minutes=5))]
    code, calls, st = run(tmp_path, monkeypatch, items, ALL)
    monkeypatch.setattr(publish, "already_live", lambda it, plat: True)
    (tmp_path / "st.json").unlink()
    calls2 = []
    monkeypatch.setattr(publish, "PLATFORMS", {p: ((lambda it, p=p: calls2.append(p) or "2"), v[1], v[2]) for p, v in publish.PLATFORMS.items()})
    assert publish.main() == 0 and calls2 == []
    assert set(json.loads((tmp_path / "st.json").read_text())["done"]) == {"dup:ig", "dup:fb"}


def test_caption_match_detects_a_live_instagram_post(monkeypatch):
    monkeypatch.setenv("IG_USER_ID", "1"); monkeypatch.setenv("IG_TOKEN", "t")
    cap = "Hello world, this is the caption of the post\n\nmore"
    monkeypatch.setattr(publish, "call", lambda *a, **k: {"data": [{"caption": "Hello world, this is the caption of the post  more"}]})
    it = {"at": "2026-11-15T12:00:00+01:00", "type": "feed", "caption": cap}
    assert publish.already_live(it, "ig") is True
    monkeypatch.setattr(publish, "call", lambda *a, **k: {"data": [{"caption": "something else"}]})
    assert publish.already_live(it, "ig") is False


def test_an_instagram_only_item_skips_facebook(tmp_path, monkeypatch):
    items = [{**item("due", -timedelta(minutes=5)), "platforms": ["ig"]}, {**item("old", -timedelta(hours=13)), "platforms": ["ig"]}]
    code, calls, st = run(tmp_path, monkeypatch, items, ALL)
    assert code == 0 and calls == [("due", "ig")] and set(st["skipped"]) == {"old:ig"}


def test_reel_cover_frame_is_sent_to_instagram(monkeypatch):
    monkeypatch.setenv("IG_USER_ID", "1"); monkeypatch.setenv("IG_TOKEN", "t")
    monkeypatch.setattr(publish, "media_url", lambda name: "u")
    seen = []
    monkeypatch.setattr(publish, "call", lambda url, params=None, method="POST", headers=None: seen.append(params) or {"id": "9", "status_code": "FINISHED"})
    publish.publish_ig({"type": "reel", "media": "m.mp4", "caption": "c", "thumb_ms": 2200})
    assert seen[0]["thumb_offset"] == 2200
    seen.clear()
    publish.publish_ig({"type": "reel", "media": "m.mp4", "caption": "c"})
    assert "thumb_offset" not in seen[0]
