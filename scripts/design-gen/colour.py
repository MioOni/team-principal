import numpy as np, colorsys, itertools
M = {
 'normal': np.eye(3),
 'protan': np.array([[0.152286,1.052583,-0.204868],[0.114503,0.786281,0.099216],[-0.003882,-0.048116,1.051998]]),
 'deutan': np.array([[0.367322,0.860646,-0.227968],[0.280085,0.672501,0.047413],[-0.011820,0.042940,0.968881]]),
 'tritan': np.array([[1.255528,-0.076749,-0.178779],[-0.078411,0.930809,0.147602],[0.004733,0.691367,0.303900]]),
}
M['deutan'][1]=[0.280085,0.672501,0.047413]
def hex2rgb(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16)/255 for i in (0,2,4)])
def lin(c): return np.where(c<=0.04045,c/12.92,((c+0.055)/1.055)**2.4)
def lab(h,vis='normal'):
    c=M[vis]@lin(hex2rgb(h)); c=np.clip(c,0,1)
    X=0.4124564*c[0]+0.3575761*c[1]+0.1804375*c[2]
    Y=0.2126729*c[0]+0.7151522*c[1]+0.0721750*c[2]
    Z=0.0193339*c[0]+0.1191920*c[1]+0.9503041*c[2]
    xn,yn,zn=0.95047,1.0,1.08883
    f=lambda t: np.cbrt(t) if t>216/24389 else (24389/27*t+16)/116
    fx,fy,fz=f(X/xn),f(Y/yn),f(Z/zn)
    return np.array([116*fy-16,500*(fx-fy),200*(fy-fz)])
def de2000(l1,l2):
    L1,a1,b1=l1; L2,a2,b2=l2
    C1=np.hypot(a1,b1); C2=np.hypot(a2,b2); Cb=(C1+C2)/2
    G=0.5*(1-np.sqrt(Cb**7/(Cb**7+25**7)))
    a1p=(1+G)*a1; a2p=(1+G)*a2
    C1p=np.hypot(a1p,b1); C2p=np.hypot(a2p,b2)
    h1p=np.degrees(np.arctan2(b1,a1p))%360 if C1p else 0
    h2p=np.degrees(np.arctan2(b2,a2p))%360 if C2p else 0
    dLp=L2-L1; dCp=C2p-C1p
    if C1p*C2p==0: dhp=0
    else:
        d=h2p-h1p
        dhp=d-360 if d>180 else d+360 if d<-180 else d
    dHp=2*np.sqrt(C1p*C2p)*np.sin(np.radians(dhp)/2)
    Lbp=(L1+L2)/2; Cbp=(C1p+C2p)/2
    if C1p*C2p==0: hbp=h1p+h2p
    else:
        s=h1p+h2p
        hbp=s/2 if abs(h1p-h2p)<=180 else (s+360)/2 if s<360 else (s-360)/2
    T=1-0.17*np.cos(np.radians(hbp-30))+0.24*np.cos(np.radians(2*hbp))+0.32*np.cos(np.radians(3*hbp+6))-0.20*np.cos(np.radians(4*hbp-63))
    dth=30*np.exp(-((hbp-275)/25)**2)
    Rc=2*np.sqrt(Cbp**7/(Cbp**7+25**7))
    Sl=1+0.015*(Lbp-50)**2/np.sqrt(20+(Lbp-50)**2)
    Sc=1+0.045*Cbp; Sh=1+0.015*Cbp*T
    Rt=-np.sin(np.radians(2*dth))*Rc
    return float(np.sqrt((dLp/Sl)**2+(dCp/Sc)**2+(dHp/Sh)**2+Rt*(dCp/Sc)*(dHp/Sh)))
def dist(a,b,vis=('normal','protan','deutan','tritan')):
    return min(de2000(lab(a,v),lab(b,v)) for v in vis)
def hsl2hex(h,s,l):
    r,g,b=colorsys.hls_to_rgb(h/360,l,s); return '#%02X%02X%02X'%(round(r*255),round(g*255),round(b*255))
