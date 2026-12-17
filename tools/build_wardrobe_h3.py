"""Original 2D equipment overlays fitted to the shipped character portraits. No AI or network."""
from pathlib import Path
from PIL import Image, ImageDraw
import numpy as np
ROOT=Path(__file__).resolve().parents[1]
BASE=ROOT/'static/assets/characters/live'; OUT=ROOT/'static/assets/characters/gear_h3'; OUT.mkdir(exist_ok=True)
# Coordinates are in a 120x256 pixel design grid; sprites share a 240x512 canvas.
COLORS={
 'knight':('#283b40','#687e83','#afc4c7','#e4e8df','#c5a46a'),
 'ranger':('#2d382b','#526b3d','#89965c','#c7c895','#b08c50'),
 'arcanist':('#262c48','#414e79','#7c8eb4','#b8d0df','#d5b76e'),
 'elementalist':('#3c2a42','#704451','#ac6f70','#e7ab83','#e3c478'),
 'novice':('#382b24','#694938','#987255','#c9a678','#b59158')}

def rgb(c):return tuple(bytes.fromhex(c[1:]))
def canvas():return Image.new('RGBA',(120,256))
def poly(d,pts,fill,edge=None):d.polygon(pts,fill=fill,outline=edge)
def gem(d,x,y,c):
 poly(d,[(x,y-5),(x+4,y),(x,y+5),(x-4,y)],c[0]);poly(d,[(x,y-3),(x+2,y),(x,y+3),(x-2,y)],c[3]);d.point((x-1,y-1),fill='#fff0c5')
def save(im,preset,key):im.save(OUT/f'{preset}_{key}.png',optimize=True)
def up(im):return im.resize((240,512),Image.Resampling.NEAREST)

def shade(mask,base,c):
 # retain the original sprite's cloth folds and silhouette, without touching skin/hair
 a=np.asarray(base).astype(float); lum=a[:,:,:3].mean(2); t=np.clip((lum-25)/125,0,1)
 lo=np.array(rgb(c[0])); hi=np.array(rgb(c[2])); rgba=np.zeros_like(a,dtype=np.uint8)
 rgba[:,:,:3]=(lo+(hi-lo)*t[:,:,None]).astype('uint8');rgba[:,:,3]=np.where(mask,a[:,:,3],0).astype('uint8');return Image.fromarray(rgba,'RGBA')
for f in sorted(BASE.glob('*_53734e.png')):
 preset=f.stem.split('_')[0];base=Image.open(f).convert('RGBA');a=np.asarray(base);b=np.asarray(Image.open(BASE/f'{preset}_71618f.png').convert('RGBA'))
 yy,xx=np.indices(a.shape[:2]);mask=(np.max(np.abs(a[:,:,:3].astype(int)-b[:,:,:3].astype(int)),2)>12)&(a[:,:,3]>0)&(yy<279)
 # pixel positions from the real art, including variation in neck height and silhouette
 ys,xs=np.where(mask);top=int(ys.min()/2);bottom=int(ys.max()/2); mid=60; waist=bottom-5
 headtop=base.getbbox()[1]//2; faceY=top-18
 # boots: identify both actual boot silhouettes below the trousers; keep transparency
 bootmask=(yy>=413)&(a[:,:,3]>0)
 for job,c in COLORS.items():
  edge,main,light,shine,gold=c
  # BODY: preserve hair and fabric shading, then add pixel trim within the clothes mask.
  im=canvas();d=ImageDraw.Draw(im)
  t=top+10; w=19 if preset.startswith('female') else 23
  if job=='knight':
   poly(d,[(mid-w,t+9),(mid-11,t+2),(mid,t+6),(mid+11,t+2),(mid+w,t+9),(mid+17,waist-7),(mid+11,waist),(mid-11,waist),(mid-17,waist-7)],main,edge)
   poly(d,[(mid-w,t+10),(mid-13,t+4),(mid-8,t+9),(mid-11,t+20),(mid-w+2,t+24)],light,edge)
   poly(d,[(mid+w,t+10),(mid+13,t+4),(mid+8,t+9),(mid+11,t+20),(mid+w-2,t+24)],light,edge)
   poly(d,[(mid-10,t+12),(mid,t+16),(mid+10,t+12),(mid+9,t+30),(mid,t+36),(mid-9,t+30)],light,edge)
   d.line([(mid,t+17),(mid,t+31)],fill=shine,width=1)
   for y in range(t+39,waist,6):d.line([(mid-12,y),(mid+12,y)],fill=edge,width=2);d.line([(mid-10,y+2),(mid+10,y+2)],fill=light)
  elif job in ('ranger','novice'):
   poly(d,[(mid-w,t+9),(mid-10,t+3),(mid,t+10),(mid+10,t+3),(mid+w,t+9),(mid+15,waist),(mid-15,waist)],main,edge)
   d.line([(mid-10,t+5),(mid,t+16),(mid+10,t+5)],fill=gold,width=2)
   d.line([(mid-w+3,t+12),(mid+13,waist-4)],fill=edge,width=5);d.line([(mid-w+3,t+12),(mid+13,waist-4)],fill=gold,width=2)
   for y in range(t+21,waist-4,8):d.line([(mid-4,y),(mid+4,y+3)],fill=light,width=2)
  else:
   poly(d,[(mid-w,t+8),(mid-10,t+2),(mid,t+12),(mid+10,t+2),(mid+w,t+8),(mid+16,waist),(mid-16,waist)],main,edge)
   d.line([(mid-10,t+4),(mid,t+14),(mid+10,t+4)],fill=gold,width=2)
   d.line([(mid,t+15),(mid,waist-2)],fill=gold,width=2)
   gem(d,mid,t+24,c)
   for x in (mid-13,mid+13):d.line([(x,t+13),(x+(2 if x<mid else -2),waist-4)],fill=light,width=1)
  d.rectangle((mid-15,waist-3,mid+15,waist+1),fill=edge);d.rectangle((mid-3,waist-4,mid+3,waist+2),fill=gold);d.rectangle((mid-1,waist-2,mid+1,waist),fill=edge)
  trim=up(im);ar=np.array(trim);ar[:,:,3]=np.where(mask,ar[:,:,3],0);body=shade(mask,base,c);body.alpha_composite(Image.fromarray(ar))
  # Long split coat tails, in front of the trousers but leaving knees and boots visible.
  if job in ('arcanist','elementalist','ranger'):
   im=canvas();d=ImageDraw.Draw(im);length={'arcanist':201,'elementalist':210,'ranger':173}[job]
   for side in [-1,1]:
    pts=[(mid+side*3,waist+2),(mid+side*15,waist+1),(mid+side*21,length-4),(mid+side*7,length),(mid+side*4,waist+14)]
    poly(d,pts,main,edge);d.line([(mid+side*14,waist+3),(mid+side*19,length-5),(mid+side*8,length-2)],fill=gold,width=1);d.line([(mid+side*8,waist+5),(mid+side*12,length-5)],fill=light,width=2)
   body.alpha_composite(up(im))
  save(body,preset,'vest' if job=='novice' else job+'2')
  # Weapon alongside hand; held hilt aligns with the sprite's right wrist, does not obscure face.
  im=canvas();d=ImageDraw.Draw(im); hand=bottom+7
  if job in ('knight','novice'):
   x=99 if preset.startswith('male') else 96; tip=hand-66 if job=='knight' else hand-42
   poly(d,[(x,tip),(x+5,tip+8),(x+2,hand-4),(x-3,hand-4),(x-4,tip+8)],light,edge);d.line([(x,tip+8),(x,hand-6)],fill=shine,width=2);d.rectangle((x-8,hand-5,x+7,hand-1),fill=gold,outline=edge);d.rectangle((x-2,hand,x+2,hand+10),fill='#54392b',outline=edge);d.rectangle((x-3,hand+10,x+3,hand+13),fill=gold,outline=edge)
  elif job=='ranger':
   x=98; pts=[(x-3,hand-53),(x+5,hand-42),(x+10,hand-20),(x+9,hand+5),(x+3,hand+27),(x-3,hand+39)]
   d.line(pts,fill=edge,width=6);d.line(pts,fill=gold,width=3);d.line([(x-3,hand-53),(x-3,hand+39)],fill=shine,width=1);d.rectangle((x+6,hand-3,x+10,hand+6),fill=main)
  else:
   x=101; d.line([(x,hand-64),(x-3,hand+66)],fill=edge,width=6);d.line([(x,hand-63),(x-3,hand+65)],fill=gold,width=3);d.line([(x,hand-59),(x-3,hand+60)],fill=light,width=1);d.ellipse((x-9,hand-80,x+9,hand-62),outline=gold,width=3);gem(d,x,hand-71,c)
   if job=='elementalist':
    poly(d,[(x,hand-88),(x+4,hand-80),(x+3,hand-74),(x,hand-69),(x-4,hand-75),(x-5,hand-81)],'#f1aa64',edge)
  save(up(im),preset,'sword' if job=='novice' else job+'0')
  if job=='novice':continue
  # HEAD: open-faced helmet / hood / scholar cap / circlet, hair and face stay visible below.
  im=canvas();d=ImageDraw.Draw(im);y=headtop+2
  if job=='knight':
   poly(d,[(41,y+18),(42,y+7),(49,y),(70,y),(78,y+8),(79,y+18),(72,y+20),(69,y+13),(51,y+13),(48,y+20)],main,edge)
   d.line([(44,y+10),(50,y+3),(69,y+3),(75,y+10)],fill=light,width=3);d.rectangle((58,y-1,62,y+12),fill=gold);d.line([(45,y+17),(49,y+18)],fill=shine,width=2);d.line([(72,y+18),(76,y+17)],fill=shine,width=2)
  elif job=='ranger':
   poly(d,[(39,y+20),(42,y+8),(49,y+1),(60,y-4),(71,y+1),(78,y+8),(81,y+20),(75,y+17),(70,y+8),(60,y+4),(50,y+8),(45,y+17)],main,edge);d.line([(43,y+15),(49,y+5),(60,y-1),(71,y+5),(77,y+15)],fill=light,width=2)
  elif job=='arcanist':
   poly(d,[(37,y+12),(43,y+8),(48,y+7),(54,y-1),(65,y-4),(72,y+7),(82,y+10),(80,y+15),(40,y+15)],main,edge);d.line([(44,y+10),(76,y+10)],fill=gold,width=2);gem(d,60,y+6,c)
  else:
   d.line([(42,y+16),(50,y+12),(60,y+14),(70,y+12),(78,y+16)],fill=edge,width=5);d.line([(42,y+15),(50,y+11),(60,y+13),(70,y+11),(78,y+15)],fill=gold,width=2);gem(d,60,y+12,c)
  save(up(im),preset,job+'1')
  # BOOTS recolor actual boot alpha + small shaft buckles.
  boots=shade(bootmask,base,c);im=canvas();d=ImageDraw.Draw(im)
  for x in (49,71):
   d.rectangle((x-4,222,x+4,224),fill=gold);d.rectangle((x-1,221,x+2,225),fill=light,outline=edge)
   if job=='knight':d.line([(x,227),(x,241)],fill=shine,width=2)
   else:d.line([(x-3,229),(x+3,232)],fill=light,width=1)
  ar=np.array(up(im));ar[:,:,3]=np.where(bootmask,ar[:,:,3],0);boots.alpha_composite(Image.fromarray(ar));save(boots,preset,job+'3')
  # Mentor keepsakes on chest/hip; book and crystal have distinctive silhouettes.
  im=canvas();d=ImageDraw.Draw(im);x=71;y=waist-8
  if job=='knight':gem(d,x,top+29,c)
  elif job=='ranger':d.ellipse((x-6,y-6,x+6,y+6),fill=edge,outline=gold,width=2);d.line([(x-2,y+3),(x+3,y-3)],fill=shine,width=2)
  elif job=='arcanist':d.rectangle((x-6,y-7,x+7,y+8),fill=edge,outline=gold);d.rectangle((x-3,y-5,x+5,y+6),fill=main);gem(d,x+1,y,c)
  else:gem(d,x,top+30,c)
  save(up(im),preset,job+'4')
print('Equipment layers:',len(list(OUT.glob('*.png'))))
