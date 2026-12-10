#!/usr/bin/env python3
"""Build the two website widgets from src/. Run after editing anything in src/:  python3 rhythms/build.py

Each output is one script the website loads from GitHub Pages:
  rhythms.js    -> Rhythms page   <div id="eh-rhythm-mount"></div><script src=".../rhythms/rhythms.js"></script>
  coming-up.js  -> Homepage       <div id="eh-coming-mount"></div><script src=".../rhythms/coming-up.js"></script>
  newsletter.js -> Homepage       <div id="eh-news-mount"></div><script src=".../rhythms/newsletter.js"></script>
  contact.js    -> Contact page   <div id="eh-contact-mount"></div><script src=".../rhythms/contact.js"></script>
"""
import json, pathlib
here = pathlib.Path(__file__).resolve().parent
src = here / 'src'

def build(name, mount):
    markup = (src / f'{name}.html').read_text(encoding='utf8')
    code = (src / f'{name}.js').read_text(encoding='utf8')
    out = ("/* Built from rhythms/src by rhythms/build.py. Edit the sources, not this file. */\n"
           "(function(){\n"
           "  var s=document.currentScript, host=document.getElementById(" + json.dumps(mount) + ");\n"
           "  if(!host){host=document.createElement('div');host.id=" + json.dumps(mount) + ";s.parentNode.insertBefore(host,s);}\n"
           "  if(host.getAttribute('data-ready'))return; host.setAttribute('data-ready','1');\n"
           "  host.innerHTML=" + json.dumps(markup) + ";\n"
           "})();\n" + code + "\n")
    out = ''.join(c if ord(c) < 128 else ('\\u%04x' % ord(c) if ord(c) < 0x10000 else c) for c in out)  # ASCII-only output
    (here / f'{name}.js').write_text(out, encoding='utf8')
    print(name, len(out))

build('rhythms', 'eh-rhythm-mount')
build('coming-up', 'eh-coming-mount')
build('newsletter', 'eh-news-mount')
build('contact', 'eh-contact-mount')
