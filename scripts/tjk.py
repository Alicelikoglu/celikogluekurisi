"""Çelikoğlu Ekürisi: TJK'dan yarış bilgilerini çekip data/kosular.json dosyasına yazar.

GitHub Actions bu dosyayı her gün kendiliğinden çalıştırır (.github/workflows/tjk.yml).
TJK'yı yormamak için istekler arasında bekler ve sadece son iki yılda koşan atlara bakar.
"""
from __future__ import annotations

import json
import re
import sys
import time
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import quote, urljoin

import requests
from bs4 import BeautifulSoup

BASE = "https://www.tjk.org"
YETISTIRICI = "ALİ RIZA ÇELİKOĞLU"   # TJK'daki yetiştirici adı
SAHIP_ID = "17677"                   # TJK'daki sahip numarası (Ali Rıza Çelikoğlu)
GUN_SINIRI = 730                     # bu kadar gündür koşmayan ata bakılmaz
PROGRAM_GUN = 3                      # bugünden itibaren kaç günlük programa bakılır
BEKLE = 1.5                          # istekler arası saniye
OUT = Path(__file__).resolve().parent.parent / "data" / "kosular.json"

S = requests.Session()
S.headers.update({
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                  "(KHTML, like Gecko) Chrome/131.0 Safari/537.36",
    "Accept-Language": "tr-TR,tr;q=0.9",
    "Referer": BASE + "/",
})


def get(path: str) -> str | None:
    url = path if path.startswith("http") else BASE + path
    for deneme in range(3):
        try:
            r = S.get(url, timeout=40)
            time.sleep(BEKLE)
            if r.status_code == 404:
                return None
            if r.status_code in (403, 429):
                print(f"TJK isteği reddetti ({r.status_code}): {url}", file=sys.stderr)
                return None
            r.raise_for_status()
            return r.text
        except requests.RequestException as e:
            print(f"Hata ({deneme + 1}/3) {url}: {e}", file=sys.stderr)
            time.sleep(5 * (deneme + 1))
    return None


def txt(el) -> str:
    return re.sub(r"\s+", " ", el.get_text(" ", strip=True)).strip() if el else ""


def tarih(s: str) -> date | None:
    m = re.search(r"(\d{1,2})\.(\d{1,2})\.(\d{4})", s or "")
    return date(int(m[3]), int(m[2]), int(m[1])) if m else None


def at_id(href: str) -> str | None:
    m = re.search(r"QueryParameter_AtId=(\d+)", href or "")
    return m[1] if m else None


def ad_temizle(ad: str) -> str:
    return re.sub(r"\s+", " ", ad.replace("(Öldü)", "")).strip()


# ---------- at listesi ----------

def liste_satirlari(html: str) -> list:
    soup = BeautifulSoup(html, "html.parser")
    return [tr for tr in soup.select("tr") if tr.select_one('a[href*="AtKosuBilgileri"]')]


def satir_oku(tr, kaynak: str) -> dict:
    hucre = {c: tr.select_one(f"td.sorgu-Atlar-{c}") for c in (
        "AtIsmi", "IrkAdi", "Cinsiyet", "Yas", "BabaAdi", "UzerineKosanSahip",
        "YetistiricAdi", "Antronoru", "SonKosu", "SadeAtKazanc")}
    a = tr.select_one('a[href*="AtKosuBilgileri"]')
    orj = [txt(x) for x in hucre["BabaAdi"].select("a")] if hucre["BabaAdi"] else []
    ad = txt(hucre["AtIsmi"]) or txt(a)
    return {
        "id": at_id(a["href"]),
        "ad": ad_temizle(ad),
        "oldu": "(Öldü)" in ad,
        "irk": txt(hucre["IrkAdi"]),
        "cinsiyet": txt(hucre["Cinsiyet"]),
        "yas": txt(hucre["Yas"]).replace("\xa0", " "),
        "baba": orj[0] if orj else "",
        "anne": orj[1] if len(orj) > 1 else "",
        "sahip": txt(hucre["UzerineKosanSahip"]),
        "yetistirici": txt(hucre["YetistiricAdi"]),
        "antrenor": txt(hucre["Antronoru"]),
        "son_kosu": txt(hucre["SonKosu"]),
        "ikramiye": txt(hucre["SadeAtKazanc"]),
        "kaynak": [kaynak],
        "tjk": BASE + "/TR/YarisSever/Query/ConnectedPage/AtKosuBilgileri?1=1&QueryParameter_AtId=" + at_id(a["href"]),
    }


def at_listesi(param: str, kaynak: str) -> list[dict]:
    atlar: dict[str, dict] = {}
    html = get("/TR/YarisSever/Query/Page/Atlar?" + param)
    if html:
        for tr in liste_satirlari(html):
            at = satir_oku(tr, kaynak)
            atlar[at["id"]] = at
    # "Daha fazla sonuç" sayfaları
    for sayfa in range(1, 20):
        html = get(f"/TR/YarisSever/Query/DataRows/Atlar?{param}&PageNumber={sayfa}")
        satirlar = liste_satirlari(html) if html else []
        yeni = 0
        for tr in satirlar:
            at = satir_oku(tr, kaynak)
            if at["id"] not in atlar:
                yeni += 1
            atlar[at["id"]] = at
        if not yeni:
            break
    return list(atlar.values())


# ---------- atın koşuları ----------

BASLIK = {
    "tarih": "tarih", "sehir": "sehir", "msf": "mesafe", "pist": "pist", "s": "sira",
    "derece": "derece", "siklet": "kilo", "jokey": "jokey", "st": "start", "gny": "ganyan",
    "grup": "grup", "knokadi": "kosu", "kcins": "cins", "ant": "antrenor", "sahip": "sahip",
    "hp": "hp", "ikramiye": "ikramiye",
}


def norm(s: str) -> str:
    s = s.lower()
    for a, b in zip("ıişğüöç", "iisguoc"):
        s = s.replace(a, b)
    return re.sub(r"[^a-z0-9]", "", s)


def kosulari_oku(html: str, at: dict) -> tuple[list[dict], dict]:
    soup = BeautifulSoup(html, "html.parser")
    kunye = {}
    spans = soup.select(".kunye span.key")
    for k in spans:
        v = k.find_next_sibling("span", class_="value")
        if v:
            kunye[txt(k)] = txt(v)
    tablo = soup.select_one("table#queryTable")
    if not tablo:
        return [], kunye
    basliklar = [BASLIK.get(norm(txt(th)), "") for th in tablo.select("thead th")]
    kosular = []
    for tr in tablo.select("tbody tr"):
        tds = tr.find_all("td", recursive=False)
        if len(tds) < 10:
            continue
        k = {}
        for ad, td in zip(basliklar, tds):
            if ad:
                k[ad] = txt(td)
        if not tarih(k.get("tarih", "")):
            continue
        sonuc = tds[0].select_one("a[href]")
        video = tr.select_one('a[href*="YarisVideo"]')
        foto = tr.select_one('a[href*="foto-cdn"]')
        k["pist"] = k.get("pist", "").split(" ")[0]
        k.update({
            "at": at["ad"], "at_id": at["id"],
            "sonuc": urljoin(BASE, sonuc["href"]) if sonuc else "",
            "video": urljoin(BASE, video["href"]) if video else "",
            "foto": foto["href"] if foto else "",
        })
        kosular.append(k)
    return kosular, kunye


# ---------- yaklaşan koşular (günlük program) ----------

def program(gun: date, takip: dict[str, dict]) -> list[dict]:
    t = gun.strftime("%d/%m/%Y")
    html = get("/TR/YarisSever/Info/Page/GunlukYarisProgrami?QueryParameter_Tarih=" + quote(t, safe=""))
    if not html:
        return []
    soup = BeautifulSoup(html, "html.parser")
    sehirler = {}
    for a in soup.select('a[href*="/Info/Sehir/GunlukYarisProgrami"]'):
        sehirler[a["href"]] = txt(a)
    adlar = {norm(v["ad"]): v for v in takip.values()}
    bulunan = []
    for href, sehir_adi in sehirler.items():
        sh = get(urljoin(BASE, href))
        if not sh:
            continue
        ss = BeautifulSoup(sh, "html.parser")
        for pane in ss.select(".races-panes > div[id]"):
            baslik = txt(pane.select_one("h3.race-no"))
            kosul = txt(pane.select_one("h3.race-config")).split(" , E.İ.D")[0]
            for tr in pane.select("tbody tr"):
                a = tr.select_one('a[href*="AtKosuBilgileri"]')
                if not a:
                    continue
                aid = at_id(a["href"])
                ad = ad_temizle(re.sub(r"\(.*?\)", "", txt(a)))
                at = takip.get(aid) or adlar.get(norm(ad))
                if not at:
                    continue
                hucre = lambda c: txt(tr.select_one(f"td.gunluk-GunlukYarisProgrami-{c}"))
                saat = re.search(r"(\d{1,2}[.:]\d{2})", baslik)
                no = re.search(r"(\d+)\.\s*Koşu", baslik)
                bulunan.append({
                    "tarih": gun.strftime("%d.%m.%Y"),
                    "saat": saat[1].replace(".", ":") if saat else "",
                    "sehir": re.sub(r"\s*\(.*", "", sehir_adi).strip(),
                    "kosu_no": no[1] if no else "",
                    "kosul": kosul,
                    "at": at["ad"], "at_id": at["id"],
                    "jokey": hucre("JokeAdi"), "kilo": hucre("Kilo"), "start": hucre("StartId"),
                    "program": BASE + "/TR/YarisSever/Info/Page/GunlukYarisProgrami?QueryParameter_Tarih="
                               + t + "#" + pane["id"],
                })
    return bulunan


def main() -> None:
    bugun = datetime.now(timezone(timedelta(hours=3))).date()
    print("At listesi alınıyor…")
    atlar: dict[str, dict] = {}
    for param, kaynak in (
        ("QueryParameter_YetistiricAdi=" + quote(YETISTIRICI) + "&QueryParameter_OLDUFLG=on", "yetistirdik"),
        ("QueryParameter_UzerineKosanSahipId=" + SAHIP_ID, "sahibiz"),
    ):
        for at in at_listesi(param, kaynak):
            if at["id"] in atlar:
                atlar[at["id"]]["kaynak"] = sorted(set(atlar[at["id"]]["kaynak"] + at["kaynak"]))
            else:
                atlar[at["id"]] = at
    print(f"{len(atlar)} at bulundu.")
    if not atlar:
        print("TJK'dan at listesi alınamadı, dosya değiştirilmedi.", file=sys.stderr)
        sys.exit(1)

    eski = {}
    if OUT.exists():
        try:
            eski = {(k["at_id"], k["tarih"]): k for k in json.loads(OUT.read_text("utf-8")).get("kosular", [])}
        except Exception:
            eski = {}

    kosular: dict[tuple, dict] = dict(eski)
    for at in atlar.values():
        son = tarih(at["son_kosu"])
        if not son or (bugun - son).days > GUN_SINIRI:
            continue
        html = get(at["tjk"].replace(BASE, ""))
        if not html:
            continue
        liste, kunye = kosulari_oku(html, at)
        at["dogum"] = kunye.get("Doğ. Trh", "")
        at["hp"] = kunye.get("Handikap P.", "")
        for k in liste:
            kosular[(k["at_id"], k["tarih"])] = k
        print(f"  {at['ad']}: {len(liste)} koşu")

    yaklasan = []
    takip = {k: v for k, v in atlar.items() if not v["oldu"]}
    for i in range(PROGRAM_GUN):
        yaklasan += program(bugun + timedelta(days=i), takip)
    print(f"{len(yaklasan)} yaklaşan koşu bulundu.")

    sirali = sorted(kosular.values(), key=lambda k: tarih(k["tarih"]) or date.min, reverse=True)
    veri = {
        "guncelleme": datetime.now(timezone(timedelta(hours=3))).strftime("%d.%m.%Y %H:%M"),
        "kaynak": "TJK (tjk.org)",
        "yaklasan": yaklasan,
        "kosular": sirali,
        "atlar": sorted(atlar.values(), key=lambda a: a["ad"]),
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(veri, ensure_ascii=False, indent=1), "utf-8")
    print(f"Yazıldı: {OUT} ({len(sirali)} koşu)")


if __name__ == "__main__":
    main()
