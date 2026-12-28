"""Second month: 31 reels for Instagram and Facebook, one a day, 28 Dec 2026 to 27 Jan 2027.
21 new motion graphics, and every third day one of the older tutorials in a new animated edit.
Appends to ../schedule.json. Safe to run again: it replaces its own items.

Rules kept on purpose (Meta, December 2026): five hashtags at most, one reel a day, only our own
material and music, no income promises, no engagement bait. Left out: tutorials 02 and 06 (a
realistic AI presenter, which needs Instagram's AI label), 14 (old prices) and 04 (shows one plan
opening several channels as a general feature, but it is MAX only)."""
import json
from datetime import date, timedelta
from pathlib import Path

START = date(2026, 12, 28)
A = "#Telegram #TelegramBot #TelegramChannel"
PLAN = [  # media name, Stockholm time, caption
 ("store", "18:24", "Your bot can run a small shop too.\n\nSell e-books, templates, audio or photo packs. The buyer pays, and the file is delivered right in the chat. The digital store comes with every paid package.\n\ntgaccess.net\n\n" + A + " #DigitalProducts"),
 ("meet", "19:07", "Say hello to the bot that looks after your paid channel.\n\nIt stays your bot, your channel and your money. TG Access handles the subscriptions behind it.\n\nStart free at tgaccess.net\n\n" + A + " #Subscriptions"),
 ("o-autopilot", "20:13", "The full TG Access tour, in under a minute.\n\nPlans, payments, access and renewals, all through your own bot.\n\ntgaccess.net\n\n" + A + " #CreatorTools"),
 ("byhand", "19:38", "\"Did you get my payment?\" \"Where is my link?\" \"Am I still active?\"\n\nIf your inbox looks like this, let your bot answer with actions instead. It adds members when payment is confirmed, reminds them before the end and removes them when it expires.\n\ntgaccess.net\n\n" + A + " #CommunityManager"),
 ("steps", "20:41", "New year, new setup. Four steps:\n\n1. Connect your bot\n2. Add your plans\n3. Choose your payment methods\n4. Share your link\n\nEvery new account gets a quick review from our team before the bot goes live.\n\ntgaccess.net\n\n" + A + " #OnlineBusiness"),
 ("o-sync", "19:22", "Sam edits a plan on the website, and the bot already knows.\n\nIt works the other way round too. One setup, two places to manage it.\n\ntgaccess.net\n\n" + A + " #CreatorTools"),
 ("pay4", "21:04", "Card, PayPal, Telegram Stars or USDT: which one do your members ask for most?\n\nSwitch on the ones you want and leave the rest off.\n\ntgaccess.net\n\n" + A + " #OnlinePayments"),
 ("moment", "20:27", "It's 3 AM, someone just subscribed, and you're asleep.\n\nCard, PayPal and Stars payments are confirmed automatically, so the private invite link goes out right away. USDT and manual transfers wait for your approval.\n\ntgaccess.net\n\n" + A + " #Automation"),
 ("o-setup", "19:53", "Save this one: the complete setup guide, start to finish.\n\nCreate the bot, connect it, add your channel, create a plan and test it as a subscriber.\n\ntgaccess.net\n\n" + A + " #Tutorial"),
 ("free", "21:17", "What does the Free package include?\n\n$0 a month\n5% commission when you sell\nUnlimited plans\nAll 4 payment methods\n1 channel, up to 70 subscribers\n\nCurrent details at tgaccess.net\n\n" + A + " #SmallBusiness"),
 ("expire", "19:44", "What happens when a subscription runs out?\n\nThe member is removed from the channel, but never banned. The moment they renew, they can come right back.\n\ntgaccess.net\n\n" + A + " #Membership"),
 ("o-everyone", "20:58", "Someone pressed Start but didn't subscribe. They can still hear from you.\n\nHere's how to write to your bot's audience, with a photo and a button. Included in the paid packages.\n\ntgaccess.net\n\n" + A + " #Marketing"),
 ("sleep", "21:31", "Night shift: covered.\n\nPayments, invite links, reminders and removals keep running while you rest.\n\ntgaccess.net\n\n" + A + " #Automation"),
 ("discount", "19:16", "Planning a weekend sale for your channel?\n\nType a code, pick the discount, set when it ends. It works at checkout inside your bot. Included in the paid packages.\n\ntgaccess.net\n\n" + A + " #Promotion"),
 ("o-anywhere", "20:33", "Laptop or phone? You don't have to pick.\n\nThe web dashboard and the panel inside your bot run on the same data.\n\ntgaccess.net\n\n" + A + " #CreatorTools"),
 ("direct", "21:09", "Follow the money: from your subscriber, straight to your own account.\n\nYou connect your own payment accounts. Subscriber payments never pass through us.\n\ntgaccess.net\n\n" + A + " #OnlinePayments"),
 ("gift", "19:29", "A birthday present that takes one minute: a subscription.\n\nA member buys it in your bot, gets a code and passes it on. Included in the paid packages.\n\ntgaccess.net\n\n" + A + " #GiftIdeas"),
 ("o-winback", "20:07", "A member didn't renew. That's not always goodbye.\n\nDiscount codes come with the paid packages, and win-back offers start with Professional.\n\ntgaccess.net\n\n" + A + " #Retention"),
 ("stats", "21:23", "Subscribers, revenue, active members: see them at a glance.\n\nThe same numbers in your bot and on the web dashboard. (The video uses demo data.)\n\ntgaccess.net\n\n" + A + " #Analytics"),
 ("refer", "19:58", "One happy member can bring the next one.\n\nEach member gets a personal invite link, and you decide what the reward is. Included in the paid packages.\n\ntgaccess.net\n\n" + A + " #Referral"),
 ("o-payments", "20:46", "How each payment method works, one by one.\n\nCards, PayPal and Stars confirm on their own. USDT waits for your tap.\n\ntgaccess.net\n\n" + A + " #OnlinePayments"),
 ("vip", "19:12", "3 renewals. 6 renewals. 10 renewals.\n\nEvery step up the VIP ladder gives loyal members a better price, applied at checkout. Included in every package.\n\ntgaccess.net\n\n" + A + " #Loyalty"),
 ("nocode", "21:37", "Things you can cross off the list: a server, code, an install.\n\nWhat you do need is a bot and a channel. We run the technical side.\n\ntgaccess.net\n\n" + A + " #NoCode"),
 ("o-longer", "20:19", "\"Can I add another month?\" Yes, in one tap.\n\nSee how extending a subscription works, for your members and for you.\n\ntgaccess.net\n\n" + A + " #Membership"),
 ("broadcast", "19:47", "One announcement, and every member has it.\n\nOr write only to the ones whose subscription ends soon. Included in the paid packages.\n\ntgaccess.net\n\n" + A + " #CommunityManager"),
 ("code", "21:13", "A giveaway, a thank-you, a free month.\n\nCreate an access code, choose how long it lasts and how many people can use it.\n\ntgaccess.net\n\n" + A + " #Giveaway"),
 ("o-promote", "20:52", "Let other people promote your channel, on your terms.\n\nThey get a personal link, you set the commission, and you approve every payout. Included in the paid packages.\n\ntgaccess.net\n\n" + A + " #AffiliateMarketing"),
 ("panel", "19:33", "Type /admin in your bot and the whole control panel opens.\n\nPlans, payments, members, codes, stats and support. Only you can see it.\n\ntgaccess.net\n\n" + A + " #CreatorTools"),
 ("plans", "20:38", "A week? A month? A whole year? You decide, and you set the price.\n\nA new price applies to new purchases only. (The prices in the video are examples.)\n\ntgaccess.net\n\n" + A + " #Subscriptions"),
 ("o-links", "21:27", "Everyone who opens your bot sees its welcome message.\n\nAdd your website, your social pages or a partner link, and see how many people tap each one.\n\ntgaccess.net\n\n" + A + " #Marketing"),
 ("remind", "19:52", "\"I forgot to renew\" has a simple fix.\n\nYour bot reminds each member 3 days before the end, and once more the day before.\n\ntgaccess.net\n\n" + A + " #Retention"),
]
assert len(PLAN) == 31 and len({p[0] for p in PLAN}) == 31 and all(p[2].count("#") <= 5 for p in PLAN)


def main():
    path = Path(__file__).resolve().parent.parent / "schedule.json"
    items = [x for x in json.loads(path.read_text(encoding="utf-8")) if "-m2-" not in x["id"]]
    for i, (name, hhmm, cap) in enumerate(PLAN):
        day = (START + timedelta(days=i)).isoformat()
        items.append({"id": f"{day}-m2-{name}", "at": f"{day}T{hhmm}:00+01:00", "type": "reel",
                      "media": f"m2-{i:02d}-{name}.mp4", "thumb_ms": 2000 if name.startswith("o-") else THUMB.get(name, 2200),
                      "caption": cap})
        if name == "o-setup":  # 144 s: Facebook's reels endpoint stops at 90 s, so there it goes up as a page video
            items[-1].update(type="video", media_fb=items[-1]["media"], title="TG Access setup guide, start to finish")
    path.write_text(json.dumps(items, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(len(items), "items in schedule.json")


THUMB = {"store": 2300, "steps": 9600, "free": 3500, "moment": 3700, "byhand": 3700, "pay4": 1800, "nocode": 2000, "code": 3000, "discount": 2600, "vip": 7600,
         "stats": 9500, "sleep": 9000, "refer": 6900, "broadcast": 5400, "expire": 3000, "gift": 4400}
if __name__ == "__main__":
    main()
