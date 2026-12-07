"""Actual-app image regression: run with a localhost server on port 8765."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'art'
results = []
cards = []
with sync_playwright() as p:
    chrome = os.environ.get('CHROME_PATH', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
    browser = p.chromium.launch(executable_path=chrome if Path(chrome).exists() else None, headless=True)
    context = browser.new_context(viewport={'width': 1024, 'height': 1366},
                                  device_scale_factor=1, service_workers='block')
    page = context.new_page()
    page.goto('http://127.0.0.1:8765/play.html?c=jjmikey', wait_until='networkidle')
    days = page.evaluate('DAYS')
    assert len(days) == 11
    for card in days:
        xs = card['sentences']
        count = 1 if len(xs) <= 8 else (len(xs) + 5) // 6
        size = (len(xs) + count - 1) // count
        checked = []
        for part in range(count):
            page.goto('http://127.0.0.1:8765/play.html?c=jjmikey', wait_until='networkidle')
            # Isolated browser context only: choose each listening bundle via
            # the app's existing persisted bundle selector, then use real buttons.
            page.evaluate('(x) => localStorage.setItem("oq:jjmikey",JSON.stringify({cparts:{["c"+x.card]:x.part}}))',
                          {'card': card['day'], 'part': part})
            page.locator(f'[data-d="{card["day"]}"]').click()
            batch = xs[part*size:(part+1)*size]
            for index, sentence in enumerate(batch):
                expected = f'/courses/jjmikey/img/story/{sentence["img"]}.jpg'
                page.wait_for_function(
                    '(path) => { const i=document.querySelector(".scene img"); return i && i.src.endsWith(path) && i.complete && i.naturalWidth>0; }',
                    arg=expected)
                row = page.locator('.scene img').evaluate(
                    '(i)=>({src:new URL(i.src).pathname,width:i.naturalWidth,height:i.naturalHeight,fallback:i.parentNode.classList.contains("fb")})')
                row.update(card=card['day'], part=part+1, ref=sentence['img'],
                           sentence_id=sentence['id'], sentence=sentence['en'])
                assert row['width'] == 1024 and row['height'] == 768 and not row['fallback'], row
                assert page.locator('.scene.fb').count() == 0
                results.append(row)
                checked.append(sentence['img'])
                if part == 0 and index == 0:
                    page.screenshot(path=str(OUT/f'jjmikey-app-card{card["day"]:02}.png'),full_page=True)
                if index+1 < len(batch):
                    page.locator('#said').click()
                    page.locator('#said').click()
        cards.append({'card':card['day'],'title':card['title'],'expected':len(xs),'loaded':len(checked),'refs':checked})
        print(f'Card {card["day"]}: {len(checked)}/{len(xs)} loaded',flush=True)
    browser.close()
new = [r for r in results if r['ref'].startswith('n')]
old = [r for r in results if r['ref'].startswith('d')]
assert len(results) == 102 and len(new) == 38 and len(old) == 64
assert len({r['ref'] for r in results}) == 102
report = {'scene_count':len(results),'new_images':len(new),'existing_images':len(old),
          'cards_opened':len(cards),'missing':102-len(results),
          'scene_emoji_fallbacks':sum(r['fallback'] for r in results),
          'method':'Actual play.html?c=jjmikey in headless Chrome, isolated iPad-sized context, all 11 cards and each listening bundle entered with app card buttons; each sentence advanced using the app said button twice; checked decoded image dimensions and scene fallback class. Service workers blocked to verify fresh files.',
          'cards':cards,'scenes':results}
(OUT/'jjmikey-situations-validation.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({k:v for k,v in report.items() if k not in ['scenes','cards']},ensure_ascii=False))
