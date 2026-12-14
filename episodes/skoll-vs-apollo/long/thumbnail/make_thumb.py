from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
W,H=1280,720; C='codex/'
bg=Image.open(C+'bg/E35.png').convert('RGB').resize((W,int(W*1536/2752)))
bg=bg.crop((0,(bg.height-H)//2,W,(bg.height-H)//2+H))
bg=ImageEnhance.Brightness(bg).enhance(0.55)
# red split vignette left, gold right
ov=Image.new('RGB',(W,H)); d=ImageDraw.Draw(ov)
for x in range(W):
    t=x/W; d.line([(x,0),(x,H)],fill=(int(170*(1-t)+40*t),int(10*(1-t)+120*t),int(20*(1-t)+10*t)))
bg=Image.blend(bg,ov,0.35)
def cel(p,h,flip=False):
    im=Image.open(p).convert('RGBA'); im=im.crop(im.getbbox())
    if flip: im=im.transpose(Image.FLIP_LEFT_RIGHT)
    return im.resize((int(im.width*h/im.height),h),Image.LANCZOS)
def put(im,x,y,col):
    a=im.split()[3]; sh=Image.new('RGBA',im.size,col); sh.putalpha(a.filter(ImageFilter.MaxFilter(15)))
    bg.paste(sh,(x,y),sh); bg.paste(im,(x,y),im)
w=cel(C+'cels/B5-3.png',640); put(w,-40,H-640+40,(10,0,0,255))
a=cel(C+'cels/C9-4.png',600); put(a,W-a.width+10,H-600+20,(255,215,90,255))
F='/home/user/horror-short/fonts/BebasNeue-Regular.ttf'; dr=ImageDraw.Draw(bg)
def txt(s,size,xy,fill,anchor):
    f=ImageFont.truetype(F,size); dr.text(xy,s,font=f,fill=fill,anchor=anchor,stroke_width=max(4,size//18),stroke_fill=(15,5,10))
txt('VS',190,(W//2,H//2+40),(255,255,255),'mm')
txt('SUN EATER',96,(24,20),(255,70,50),'la')
txt('SUN GOD',96,(W-24,20),(255,210,80),'ra')
txt('WHO SURVIVES?',70,(W//2,H-20),(255,255,255),'ms')
bg.save('thumbnail/thumbnail.jpg',quality=92); bg.save('thumbnail/thumbnail.png')
