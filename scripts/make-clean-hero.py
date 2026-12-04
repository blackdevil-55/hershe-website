#!/usr/bin/env python3
"""Rebuild HerShe's short hero illustration without baked-in speech bubbles.
The moving illustrated woman is retained from the user's original animation.
"""
from pathlib import Path
import cv2
import numpy as np
import subprocess
import sys

source = Path(sys.argv[1])
output = Path(sys.argv[2])
cap = cv2.VideoCapture(str(source))
if not cap.isOpened():
    raise RuntimeError(f"Cannot open video: {source}")
fps = cap.get(cv2.CAP_PROP_FPS) or 24
width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
if (width, height) != (1280, 720):
    raise RuntimeError(f"Unexpected video resolution: {width}x{height}")
# Keep the illustrated woman's moving hair, face, outfit, and lower floral elements.
# The question-bubble text around her sits outside this soft subject-shaped matte.
outline = np.array([
 (608,209),(697,209),(755,235),(797,288),(823,351),
 (864,414),(905,485),(928,575),(965,720),(302,720),
 (337,615),(351,553),(392,472),(419,405),(440,346),
 (471,281),(514,234),(558,215)
], dtype=np.int32)
alpha = np.zeros((height,width), np.uint8)
cv2.fillPoly(alpha, [outline], 255)
alpha = cv2.GaussianBlur(alpha, (0,0), 19).astype(np.float32)[:,:,None]/255.
ys,xs = np.mgrid[0:height,0:width].astype(np.float32)
px,py=xs/width,ys/height
a=np.array([244.,226.,249.],np.float32)
b=np.array([255.,230.,240.],np.float32)
weight=(px*.67+py*.16).clip(0,1)[:,:,None]
background=a[None,None,:]*(1-weight)+b[None,None,:]*weight
bloom=np.exp(-((px-.73)**2/.15+(py-.40)**2/.42))[:,:,None]
background=np.clip(background+bloom*np.array([4.,2.,-2.],np.float32),0,255)
bottom=np.clip((py-.68)*3,0,1)[:,:,None]
background=(background*(1-bottom*.10)+np.array([240.,212.,246.],np.float32)*(bottom*.10)).astype(np.uint8)
temporary=output.with_suffix(".intermediate.avi")
writer=cv2.VideoWriter(str(temporary),cv2.VideoWriter_fourcc(*"MJPG"),fps,(width,height))
if not writer.isOpened():
    raise RuntimeError("Could not create intermediate animation")
frame_count=0
while True:
    ok,frame=cap.read()
    if not ok:
        break
    clean=(frame.astype(np.float32)*alpha+background.astype(np.float32)*(1-alpha)).astype(np.uint8)
    writer.write(clean)
    frame_count+=1
writer.release()
cap.release()
if frame_count < 90:
    raise RuntimeError(f"Unexpected frame count: {frame_count}")
subprocess.run([
    "ffmpeg","-hide_banner","-loglevel","error","-y",
    "-i",str(temporary),"-an","-c:v","libx264","-preset","medium",
    "-crf","23","-pix_fmt","yuv420p","-movflags","+faststart",str(output)
],check=True)
temporary.unlink()
print(f"Created text-free animation with {frame_count} frames: {output} ({output.stat().st_size} bytes)")
