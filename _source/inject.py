import sys
p=sys.argv[1];s=open(p).read()
pre=open('/tmp/pre.html').read();ld=open('/tmp/ld.html').read()
head="<script>document.documentElement.className+=' js'</script><style>.js .pre{position:absolute;left:-99999px;top:0}.pre{max-width:760px;margin:0 auto;padding:40px 24px;font:16px/1.6 Georgia,serif;color:#15120F}</style>\n"+ld+"\n</head>"
s=s.replace('</head>',head,1)
s=s.replace('<div id="root"></div>','<div id="root">'+pre+'</div>',1)
open(p,'w').write(s);print('ok',len(s))
