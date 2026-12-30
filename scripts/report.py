"""Run from project root with ReportLab 4.4.10."""
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.utils import simpleSplit
import re
c=Canvas('docs/Report.pdf',pagesize=(595,842),invariant=1)
c.setTitle('ThermoTruss Observatory | December 2026')
sections=Path('docs/Report.md').read_text().split('## ')[1:]
for page,indices in enumerate([[0,1,2,3],[6,7,4,5]],1):
    c.setFillColorRGB(.05,.18,.26)
    c.rect(0,745,595,97,fill=1,stroke=0)
    c.setFillColorRGB(1,1,1)
    c.setFont('Helvetica-Bold',23)
    c.drawString(46,787,'ThermoTruss Observatory')
    c.setFont('Helvetica',10)
    c.drawString(46,762,'Vishnu Karthick Pandian C   /   AI-assisted study   /   December 2026')
    y=708
    for i in indices:
        title,body=sections[i].strip().split('\n',1)
        c.setFillColorRGB(0,.42,.39)
        c.setFont('Helvetica-Bold',15)
        c.drawString(46,y,title)
        y-=23
        c.setFillColorRGB(.09,.18,.24)
        c.setFont('Helvetica',11)
        for line in body.splitlines():
            link=re.search(r'\[(.+?)\]\((.+?)\)',line)
            if link:
                c.linkURL(link[2],(46,y-3,545,y+12))
                line=link[1]+'  (link)'
            for part in simpleSplit(line,'Helvetica',11,500):
                c.drawString(46,y,part)
                y-=16
        y-=20
    assert y>40
    c.drawString(46,28,'STRUCTURAL MECHANICS    /    011                                         '+str(page))
    c.showPage()
c.save()
