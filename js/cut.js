// Lifts a product off its plain studio background, so only the piece shows on the product page and in the main banner.
// A photo that is already cut out is only trimmed. A photo with a busy background is left exactly as it is.
const Cut=(()=>{
  const done={}; // photo id -> {t,f}: the cut small copy and the cut full size. Each is {u,low,raw}
  async function lift(src){
    const im=new Image();im.src=src;await im.decode();
    const raw={u:src,low:false,raw:true},k=Math.min(1,1300/Math.max(im.width,im.height)),W=Math.round(im.width*k),H=Math.round(im.height*k),N=W*H;
    const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,W,H);
    const pic=x.getImageData(0,0,W,H),d=pic.data;
    if(d[3]>20&&d[(W-1)*4+3]>20){
      // The background colour, read down both sides of the photo because studio light is rarely even
      const e=Math.max(2,W>>7),ref=[0,1,2].map(q=>{let s=0;for(let y=0;y<e;y++)for(let i=0;i<e;i++)s+=d[(y*W+i)*4+q]+d[(y*W+W-1-i)*4+q];return s/(2*e*e)});
      const side=[new Float32Array(H*3),new Float32Array(H*3)];let good=0;
      side.forEach((a,r)=>{let keep=ref;for(let y=0;y<H;y++){const v=[0,1,2].map(q=>{let s=0;for(let i=0;i<e;i++)s+=d[(y*W+(r?W-1-i:i))*4+q];return s/e});
        if(Math.max(...v.map((n,q)=>Math.abs(n-ref[q])))<34){keep=v;good++}a.set(keep,y*3)}});
      let top=0;for(let i=0;i<W;i++)if(Math.max(...[0,1,2].map(q=>Math.abs(d[i*4+q]-ref[q])))<34)top++;
      if(good<H*1.5||top<W*.8)return raw;
      const bg=(i,q)=>{const y=(i/W)|0,t=(i-y*W)/W;return side[0][y*3+q]*(1-t)+side[1][y*3+q]*t};
      const far=new Uint8Array(N);for(let i=0;i<N;i++)far[i]=Math.max(Math.abs(d[i*4]-bg(i,0)),Math.abs(d[i*4+1]-bg(i,1)),Math.abs(d[i*4+2]-bg(i,2)));
      // Spread inwards from the edges through the background and its soft shadows, stopping where the piece begins
      const out=new Uint8Array(N),st=new Int32Array(N);let n=0;
      // A shadow keeps the background's tint, or turns slightly warmer. Grey cloth is cooler than the background, so it is never mistaken for one.
      const shade=(i,step)=>{const a=d[i*4]/bg(i,0),b=d[i*4+1]/bg(i,1),g=d[i*4+2]/bg(i,2),w=a-g;if(a>1.01||Math.abs(a-b)>.07)return false;
        return (Math.abs(w)<.03&&far[i]<70&&step<7)||(w>.012&&w<.11&&far[i]<150&&step<18)};
      const put=i=>{out[i]=1;st[n++]=i};
      for(let i=0;i<W;i++){if(far[i]<16)put(i);const j=N-1-i;if(!out[j]&&far[j]<16)put(j)}
      for(let y=1;y<H-1;y++)for(const i of [y*W,y*W+W-1])if(!out[i]&&far[i]<16)put(i);
      while(n){const i=st[--n],px=i%W;for(const j of [px?i-1:-1,px<W-1?i+1:-1,i-W,i+W]){if(j<0||j>=N||out[j])continue;
        const step=Math.max(Math.abs(d[i*4]-d[j*4]),Math.abs(d[i*4+1]-d[j*4+1]),Math.abs(d[i*4+2]-d[j*4+2]));
        if(far[j]<12||shade(j,step))put(j)}}
      let left=0;for(let i=0;i<N;i++)left+=!out[i];if(left<N*.1||left>N*.93)return raw;
      const src2=new Uint8ClampedArray(d);
      for(let i=0;i<N;i++){const o=i*4;
        if(out[i]){const a=Math.max(0,far[i]-10)/255;d[o]=d[o+1]=d[o+2]=0;d[o+3]=a*200;continue} // what is left of the shadow
        // Along the outline, swap the background's tint for the colour of the piece just inside it
        const X=i%W,Y=(i/W)|0;let near=0;for(let v=-2;v<=2&&!near;v++)for(let h=-2;h<=2;h++){const a=X+h,b=Y+v;if(a>=0&&b>=0&&a<W&&b<H&&out[b*W+a]){near=1;break}}
        if(!near)continue;let best=i;for(let v=-3;v<=3;v++)for(let h=-3;h<=3;h++){const a=X+h,b=Y+v,j=b*W+a;if(a>=0&&b>=0&&a<W&&b<H&&!out[j]&&far[j]>far[best])best=j}
        for(let q=0;q<3;q++)d[o+q]=src2[best*4+q];d[o+3]=255*Math.min(1,far[i]/(far[best]*.92||1))}
      x.putImageData(pic,0,0)}
    // Trim the empty space, so every piece sits in the middle at the same size
    let l=W,t=H,r=0,b=0;for(let y=0;y<H;y++)for(let i=0;i<W;i++)if(d[(y*W+i)*4+3]>90){if(i<l)l=i;if(i>r)r=i;if(y<t)t=y;b=y}
    if(r<=l||b<=t)return raw;const p=Math.round(W*.02);l=Math.max(0,l-p);t=Math.max(0,t-p);const low=b>=H-3;r=Math.min(W,r+p);b=Math.min(H,b+1+(low?0:p));
    const o=document.createElement('canvas');o.width=r-l;o.height=b-t;o.getContext('2d').drawImage(c,-l,-t);
    const u=await new Promise(z=>o.toBlob(z,'image/webp',.92));return u?{u:URL.createObjectURL(u),low,raw:false}:raw}
  const make=async(m,k,src)=>{const e=done[m.id]??={};return e[k]??=await (e['p'+k]??=lift(src).catch(()=>({u:src,low:false,raw:true})))};
  const get=m=>done[m.id]?.f||done[m.id]?.t,later=m=>get(m).low||get(m).raw?1:0;
  // Photos of the piece by itself come first. Photos on a model run off the bottom edge, so they follow, and so do photos that could not be cut out.
  return {lift,get,sort:a=>a.every(get)?[...a].sort((x,y)=>later(x)-later(y)):a,small:m=>make(m,'t',th(m)),async big(m){const u=await photo(m.id);return u?make(m,'f',u):null}}
})();
