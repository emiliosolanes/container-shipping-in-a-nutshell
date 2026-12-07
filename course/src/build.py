# Build a module page: python3 course/src/build.py m1   (m0 builds the course home, index.html)
import sys, os, re
D = os.path.dirname(os.path.abspath(__file__))
name = sys.argv[1]
r = lambda f: open(os.path.join(D, f)).read() if os.path.exists(os.path.join(D, f)) else ''
html = r(name + '.html')
m = re.match(r'\s*<title>(.*?)</title>', html)
assert m, 'page must start with <title>'
title = m.group(0)
body = html[m.end():]
out = ('<!DOCTYPE html>\n<html lang="en">\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' + title + '\n'
       '<link rel="preconnect" href="https://fonts.googleapis.com">\n'
       '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap">\n'
       '<style>\n' + r('base.css') + '\n' + r(name + '.css') + '\n</style>\n' + body +
       '\n<script>\n' + r('common.js') + '\n' + r(name + '.js') + '\n</script>\n')
open(os.path.join(D, '..', ('index' if name == 'm0' else name) + '.html'), 'w').write(out)
print('built', name, len(out))
