/* DU Maths Onco 2026-2027 · remise a niveau maths · figures de la seance
   Regression lineaire, regression logistique, matrices. Donnees TCGA LUAD/LUSC. */
(() => {
  const D = {"age_gene":"NTHL1","age_points":[[14.56,68.1],[60.73,52.2],[4.67,59.2],[18.68,76.5],[24.07,41.5],[13.8,58.5],[12.26,73.4],[34.55,58.7],[20.76,62.6],[21.38,52.5],[42.46,57.4],[17.91,72.3],[18.05,41.2],[27.51,63.2],[22.05,73.8],[13.1,58.9],[65.02,59.3],[23.09,72.3],[28.32,69.7],[28.83,64.0],[33.05,80.8],[17.09,65.8],[16.18,48.3],[17.75,57.2],[51.74,52.4],[43.98,58.1],[20.18,61.9],[74.39,76.7],[29.42,68.5],[16.37,72.0],[13.86,63.8],[29.3,77.9],[114.95,64.3],[16.37,48.7],[33.82,47.6],[44.04,81.1],[19.36,65.9],[14.44,65.5],[6.75,59.7],[17.53,66.8],[11.51,70.4],[13.83,84.3],[19.19,75.3],[28.28,59.6],[40.67,63.7],[46.84,52.8],[9.75,83.8],[2.34,76.4],[44.75,53.4],[12.77,64.3],[23.63,60.4],[14.95,78.9],[23.58,51.9],[17.98,73.1],[15.93,68.4],[29.34,58.5],[80.18,53.8],[18.4,55.3],[9.55,47.2],[16.28,82.7],[8.25,73.2],[35.75,63.9],[13.98,68.8],[17.7,73.2],[17.7,70.6],[11.7,59.6],[33.8,56.5],[8.19,76.0],[13.84,52.9],[18.82,66.0],[13.77,65.0],[20.58,72.3],[15.74,62.4],[48.22,77.5],[17.29,84.7],[8.99,69.6],[19.03,67.3],[14.01,58.8],[26.56,61.5],[33.83,56.4],[3.58,77.0],[23.72,43.7],[40.42,60.4],[12.44,65.6],[90.83,62.6],[22.64,69.6],[16.73,64.7],[34.18,73.1],[30.69,66.6],[34.77,64.3],[49.39,69.5],[55.17,75.1],[19.54,69.4],[22.88,74.6],[43.58,80.2],[6.72,73.5],[15.07,69.8],[11.07,57.8],[3.93,71.0],[18.74,74.5],[60.81,63.5],[5.27,67.0],[61.69,66.1],[12.76,73.8],[75.03,67.6],[38.06,62.6],[17.33,68.6],[15.6,69.3],[24.39,67.8],[48.82,56.9],[51.1,74.1],[34.97,57.7],[10.61,70.3],[20.69,59.0],[18.69,68.3],[35.42,75.1],[33.88,70.7],[40.56,71.3],[18.8,64.5],[25.59,62.2],[10.59,66.5],[13.39,50.2],[26.55,76.7],[33.24,84.5],[12.53,71.6],[17.05,65.1],[21.84,72.2],[22.81,79.3],[23.1,59.7],[14.51,79.2],[38.46,75.6],[11.46,80.4],[64.01,41.8],[8.09,76.8],[73.59,65.2],[9.88,56.5],[18.98,58.1],[42.26,61.1],[141.68,74.1],[19.38,70.3],[17.45,55.9],[10.44,66.1],[26.03,72.4],[23.4,57.3],[16.91,81.8],[16.88,60.0],[38.37,84.0],[12.12,65.8],[38.66,59.2],[24.53,64.0],[34.01,59.5],[20.22,71.2],[13.66,67.8],[24.2,70.6],[15.42,70.5],[13.71,70.8],[14.75,51.7],[33.7,51.8],[14.56,62.7],[17.68,80.4],[49.19,80.0],[10.47,74.5],[12.27,64.9],[12.82,68.6],[93.87,87.2],[19.95,55.4],[35.48,73.9],[10.47,62.3],[32.74,59.3],[38.31,65.1],[25.8,47.8],[17.69,67.3],[26.52,83.0],[25.59,55.8],[29.49,60.2],[57.73,75.7],[19.74,64.6],[16.9,62.3],[15.77,83.2],[38.05,52.3],[21.59,71.8],[14.96,67.8],[17.4,57.0],[17.06,79.0],[14.5,71.8],[33.72,59.8],[44.33,73.4],[18.65,72.2],[20.88,55.7],[51.14,75.9],[18.86,70.9],[25.9,62.8],[63.97,61.7],[40.82,60.7],[37.42,57.0],[24.14,60.6],[21.27,85.2],[9.81,71.6],[21.76,69.0],[18.5,77.8],[18.6,65.2],[85.48,60.5],[17.56,56.9],[10.49,73.2],[56.7,67.2],[36.11,53.9],[27.64,70.6],[20.04,65.7],[18.99,83.3],[25.79,59.6],[47.12,78.5],[15.58,61.4],[12.88,67.5],[19.31,62.6],[12.51,71.4],[7.83,73.4],[17.87,74.0],[37.7,63.1],[7.21,72.9],[7.95,69.8],[18.02,74.5],[36.42,53.6],[14.06,90.0],[9.73,58.7],[21.52,52.8],[16.29,64.1],[21.98,77.1],[28.46,75.2],[16.85,62.1],[15.65,64.0],[11.73,77.1],[12.32,70.8],[19.66,55.9],[10.52,67.1],[10.97,66.3],[19.7,81.9],[27.37,61.8],[42.99,65.1],[18.0,71.4],[9.17,45.0],[9.48,68.3],[35.67,81.3],[24.41,74.3],[15.98,49.3],[16.4,75.3],[7.41,62.6],[20.41,81.7],[20.78,80.5],[20.34,60.1],[26.6,52.1],[20.98,66.4],[17.9,46.8],[51.16,62.0],[35.79,46.0],[60.41,46.6],[14.48,65.8],[45.09,70.9],[13.24,57.3],[17.24,71.5],[10.45,68.6],[16.41,53.9],[7.77,62.2],[53.49,73.3],[23.51,75.6],[22.38,72.8],[18.66,78.0],[6.91,85.5],[47.88,53.1],[75.41,61.7],[25.77,64.3],[22.15,61.3],[41.06,76.3],[11.34,71.7],[14.09,76.7],[8.96,79.0],[26.45,79.0],[25.37,73.8],[54.48,60.0],[22.04,75.5],[30.68,61.5],[84.19,72.0],[19.2,70.0],[77.9,52.8],[29.7,51.4],[34.49,63.4],[15.17,73.1],[11.41,81.7],[11.03,71.8],[16.1,69.7],[61.38,68.5],[33.37,78.2],[86.97,45.4],[30.35,59.3],[22.03,73.1],[20.77,68.7],[5.44,74.1],[15.15,68.3],[35.35,73.5],[32.61,74.6],[50.3,69.7],[17.41,57.4],[16.18,67.6],[22.49,74.8],[33.1,56.4],[19.08,63.4],[6.67,75.0],[26.43,64.8],[31.45,69.2],[52.98,86.5],[22.93,71.4],[25.6,59.1],[64.88,41.5],[9.89,70.3],[11.01,69.8],[18.23,59.9],[12.88,60.0],[24.14,80.9],[13.01,73.8],[42.92,76.8],[19.56,67.3]],"age_theta":[68.731,-0.06549],"class_gene":"NKX2-1","class_points":[[127.15,0],[0.33,1],[120.7,0],[2.07,1],[9.65,1],[176.45,0],[0.34,1],[77.31,0],[0.17,1],[93.26,0],[0.61,1],[105.48,0],[106.33,0],[1.54,1],[71.67,0],[1.37,1],[1.82,1],[2.16,1],[4.58,1],[91.51,0],[7.56,1],[0.0,1],[2.3,1],[3.21,0],[132.87,0],[82.7,0],[0.22,1],[82.33,0],[0.77,1],[11.92,1],[3.06,1],[140.5,0],[14.55,1],[113.46,0],[34.45,0],[19.98,1],[3.59,1],[70.94,0],[124.35,0],[0.95,1],[0.11,1],[8.71,0],[20.82,0],[2.13,1],[103.2,0],[6.88,1],[0.93,1],[101.53,0],[77.03,1],[13.32,0],[121.63,0],[7.97,1],[7.04,1],[67.14,1],[12.01,1],[0.15,1],[39.71,1],[1.8,1],[2.27,1],[53.48,0],[9.05,1],[0.12,0],[7.13,1],[163.72,0],[152.59,0],[20.98,0],[569.03,1],[3.65,1],[20.53,0],[59.65,0],[0.05,1],[84.57,0],[0.22,1],[169.91,0],[107.21,0],[201.12,0],[4.95,1],[2.32,0],[123.19,0],[3.46,1],[39.18,0],[74.52,1],[94.25,0],[10.57,0],[344.14,0],[0.01,1],[89.78,0],[194.04,0],[1.25,1],[72.81,0],[0.3,1],[0.46,1],[0.34,1],[0.69,1],[57.74,0],[3.38,1],[176.18,0],[135.6,0],[0.67,1],[6.67,1],[7.45,1],[3.17,1],[39.13,0],[389.55,0],[76.35,0],[1.37,1],[1.42,1],[68.07,0],[1.73,0],[48.86,0],[14.69,1],[0.62,1],[19.16,1],[66.94,0],[0.05,1],[0.1,1],[123.76,0],[0.05,1],[289.32,0],[55.07,0],[34.67,0],[0.43,1],[84.92,0],[23.56,0],[1.06,1],[244.03,0],[1.13,1],[0.82,1],[3.66,1],[0.01,1],[2.16,1],[104.31,0],[2.36,1],[99.36,0],[0.64,1],[30.08,0],[11.32,1],[23.96,0],[0.13,1],[1.42,0],[104.84,0],[86.4,0],[0.85,1],[103.11,0],[2.0,1],[70.4,0],[181.76,0],[137.1,0],[2.35,1],[0.12,1],[14.71,1],[4.48,1],[49.82,0],[8.13,1],[1.56,1],[0.0,1],[0.04,1],[0.25,1],[89.44,0],[24.3,0],[69.07,0],[1.51,1],[66.67,0],[19.77,1],[59.79,0],[1.66,1],[51.96,0],[256.59,0],[0.33,0],[59.82,1],[5.22,1],[6.56,1],[1.22,0],[7.2,1],[13.06,1],[1.94,1],[7.39,1],[40.57,0],[0.33,0],[1.06,1],[0.94,1],[5.09,1],[97.02,0],[205.84,0],[3.65,1],[7.28,1],[0.09,1],[21.42,1],[0.42,1],[0.27,1],[16.34,0],[39.97,0],[103.75,0],[39.89,1],[0.0,1],[3.3,1],[186.88,0],[248.68,0],[2.42,1],[2.24,1],[151.86,0],[24.19,0],[25.15,1],[1.51,1],[6.77,1],[0.23,1],[51.28,0],[170.5,0],[91.47,0],[1.05,1],[2.41,1],[17.03,0],[162.61,0],[0.45,1],[82.37,0],[65.81,0],[7.8,1],[143.27,0],[0.08,1],[3.75,1],[91.06,0],[76.08,0],[15.54,0],[7.57,1],[106.58,0],[77.47,0],[5.53,1],[121.55,0],[108.5,0],[0.32,1],[92.42,0],[0.59,1],[119.59,0],[16.34,0],[0.16,1],[0.29,1],[173.29,0],[0.28,1],[123.96,0],[4.52,0],[70.55,0],[120.04,0],[150.92,0],[31.59,0],[37.48,1],[35.69,0],[0.29,1],[159.45,0],[173.87,0],[135.23,0],[5.52,1],[2.57,1],[5.8,1],[77.81,0],[82.46,0],[115.65,0],[0.74,1],[4.31,1],[4.46,1],[69.51,0],[2.09,1],[0.04,1],[60.38,0],[82.22,0],[0.03,1],[2.93,1],[108.48,0],[0.45,1],[103.49,0],[0.32,1],[73.48,0],[80.59,0],[129.56,0],[98.81,0],[125.74,0],[20.94,0],[12.9,1],[57.45,0],[1.95,1],[1.82,1],[80.25,0],[82.96,0],[106.7,0],[67.49,1],[1.29,0],[0.11,1],[8.17,1],[0.12,1],[4.82,1],[107.16,0],[0.23,1],[4.21,1],[0.92,1],[60.89,0],[0.13,1],[0.79,1],[1.42,1],[1.03,1],[206.77,0],[91.78,0]],"n_total":933,"n_lusc":479,"n_luad":454,"uni_coef":-0.062154595856874516,"uni_intercept":2.169448499837971,"acc_uni_insample":0.897,"acc_multi_test":0.947,"median_lusc":2.1,"median_luad":91.3};
  const el = Plot.el;

  const byId = id => document.getElementById(id);
  const num = Plot.fmt;
  const red = 'var(--red)', ink = 'var(--ink)', plum = 'var(--plum)', blue = 'var(--blue)';
  const dotStyle = { fill: red, stroke: '#fff', 'stroke-width': 2 };
  const svgText = (g, x, y, text, attrs = {}) => {
    el('text', { x, y, fill: ink, 'font-size': 24, ...attrs }, g).textContent = text;
  };
  const svgLine = (g, [x1, y1], [x2, y2], attrs = {}) =>
    el('line', { x1, y1, x2, y2, stroke: ink, 'stroke-width': 2, ...attrs }, g);
  function bindPair(prefix, draw) {
    const inputs = ['t0', 't1'].map(k => byId(`${prefix}-${k}`));
    const update = () => {
      const [a, b] = inputs.map(i => Number(i.value));
      inputs.forEach(i => { byId(i.id + '-out').textContent = num(i.value, 3); });
      draw(a, b);
    };
    inputs.forEach(i => i.addEventListener('input', update));
    update();
    return { update, inputs };
  }

  // Animation de présentation : interpolation vers l'optimum, pas un algorithme d'ajustement.
  function revealMinimum(prefix, {inputs, update}, best, describe) {
    const button = byId(`${prefix}-opt`), out = byId(`${prefix}-opt-out`);
    let frame = null;
    const cancel = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      button.disabled = false;
      out.textContent = '';
    };
    inputs.forEach(i => i.addEventListener('input', cancel));
    button.addEventListener('click', () => {
      cancel();
      const start = inputs.map(i => Number(i.value));
      const move = t => { inputs.forEach((i,k) => { i.value = String(t === 1 ? best[k] : start[k]+(best[k]-start[k])*t); }); update(); };
      const finish = () => { frame = null; move(1); button.disabled = false; out.textContent = describe(...best); };
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || start.every((v,k) => v === best[k])) return finish();
      button.disabled = true;
      let t0;
      const animate = now => {
        t0 ??= now;
        const t = Math.min(1,(now-t0)/1000);
        if (t === 1) return finish();
        move(t*t*(3-2*t));
        frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    });
  }

  // Newton amorti sur le log-loss non pénalisé, avec x/100 pour le conditionnement.
  function logisticMinimum(data, loss) {
    let a = 0, b = 0;
    for (let iter=0; iter<60; iter++) {
      let g0=0,g1=0,h00=0,h01=0,h11=0;
      for (const [x,y] of data) {
        const t=x/100, p=1/(1+Math.exp(-a-b*t)), w=p*(1-p);
        g0+=p-y; g1+=(p-y)*t; h00+=w; h01+=w*t; h11+=w*t*t;
      }
      if (Math.max(Math.abs(g0),Math.abs(g1))/data.length < 1e-11) return [a,b/100];
      const det=h00*h11-h01*h01, da=(h11*g0-h01*g1)/det, db=(h00*g1-h01*g0)/det;
      const previous=loss(a,b/100);
      let step=1;
      while (step>1e-8 && loss(a-step*da,(b-step*db)/100)>previous) step/=2;
      a-=step*da; b-=step*db;
    }
    throw new Error('Minimum logistique non convergé');
  }

  function rotatableLoss(svg, aRange, bRange, loss, {prefix, title, zStep = 1}) {
    svg.setAttribute('viewBox','0 0 900 455');
    const lerp = ([lo,hi],t) => lo+(hi-lo)*t;
    const N=18, zmax=zStep*Math.ceil(Math.max(...aRange.flatMap(a=>bRange.map(b=>loss(a,b))))/zStep);
    const grid=Array.from({length:N+1},(_,i)=>Array.from({length:N+1},(_,j)=>loss(lerp(aRange,i/N),lerp(bRange,j/N))));
    const mesh=el('g',{},svg), marker=el('g',{},svg);
    let yaw=0.62, tilt=0.46, current=[0,0,0], drag;
    function xyz(u,v,z) {
      u-=0.5; v-=0.5;
      const c=Math.cos(yaw), s=Math.sin(yaw);
      const depth=u*s+v*c;
      return [450+565*(u*c-v*s), 310-280*Math.sin(tilt)*depth-218*Math.cos(tilt)*z/zmax];
    }
    const mark=(a,b,z)=>{
      current=[a,b,z];
      const u=(a-aRange[0])/(aRange[1]-aRange[0]), v=(b-bRange[0])/(bRange[1]-bRange[0]);
      marker.innerHTML='';
      svgLine(marker,xyz(u,v,0),xyz(u,v,z),{stroke:red,'stroke-dasharray':'5 5'});
      const [cx,cy]=xyz(u,v,z);
      el('circle',{cx,cy,r:10,...dotStyle},marker);
    };
    function render() {
      mesh.innerHTML='';
      const corners=[[0,0],[1,0],[1,1],[0,1]];
      const coords=arr=>arr.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ');
      const text=(p,label,attrs)=>svgText(mesh,...p,label,attrs);
      const front=corners.reduce((p,q)=>xyz(...q,0)[1]>xyz(...p,0)[1]?q:p);
      const [u,v]=front;
      el('polygon',{points:coords(corners.map(p=>xyz(...p,0))),fill:'var(--violet-tint)',stroke:'var(--rule)'},mesh);
      for(let i=0;i<=N;i++){
        el('polyline',{points:coords(grid[i].map((z,j)=>xyz(i/N,j/N,z))),fill:'none',stroke:blue,'stroke-width':2,'stroke-opacity':0.72},mesh);
        el('polyline',{points:coords(grid.map((r,j)=>xyz(j/N,i/N,r[i]))),fill:'none',stroke:plum,'stroke-width':2,'stroke-opacity':0.72},mesh);
      }
      const [leftU,leftV]=corners.reduce((p,q)=>xyz(...q,0)[0]<xyz(...p,0)[0]?q:p);
      svgLine(mesh,xyz(leftU,leftV,0),xyz(leftU,leftV,zmax));
      for(let z=0;z<=zmax;z+=zStep){
        const [x,y]=xyz(leftU,leftV,z);
        svgLine(mesh,[x-6,y],[x,y]);
        text([x-10,y+6],num(z),{'text-anchor':'end','font-size':19});
      }
      svgLine(mesh,xyz(u,v,0),xyz(1-u,v,0));
      svgLine(mesh,xyz(u,v,0),xyz(u,1-v,0));
      // Les graduations restent sous le plan et l'étiquette identifie chaque axe.
      for (const [range, get, label, color] of [[aRange,t=>xyz(t,v,0),'θ₀',plum],[bRange,t=>xyz(u,t,0),'θ₁',blue]]) {
        for (const t of [0.15,0.5,0.85]) {
          const [x,y]=get(t);
          text([x,y+20],num(lerp(range,t),3),{fill:color,'text-anchor':'middle','font-size':19});
        }
        const [x,y]=get(0.5);
        text([x,y+44],label,{fill:color,'text-anchor':'middle','font-weight':700});
      }
      text([20,33],title,{'font-weight':650});
      mark(...current);
    }
    const orbit=(dx,dy)=>{yaw+=dx;tilt=Math.max(0.23,Math.min(0.82,tilt+dy));render();};
    svg.addEventListener('pointerdown',e=>{
      if(e.button!==0 || drag) return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY};
      svg.setPointerCapture(e.pointerId);
      svg.style.setProperty('cursor','grabbing');
    });
    svg.addEventListener('pointermove',e=>{
      if(drag?.id!==e.pointerId) return;
      orbit((e.clientX-drag.x)*0.009,(e.clientY-drag.y)*0.007);
      drag.x=e.clientX; drag.y=e.clientY;
    });
    for(const type of ['pointerup','pointercancel','lostpointercapture']) svg.addEventListener(type,e=>{
      if(drag?.id===e.pointerId){drag=null;svg.style.setProperty('cursor','grab');}
    });
    byId(`${prefix}-orbit-left`).addEventListener('click',()=>orbit(-0.35,0));
    byId(`${prefix}-orbit-right`).addEventListener('click',()=>orbit(0.35,0));
    byId(`${prefix}-orbit-reset`).addEventListener('click',()=>{yaw=0.62;tilt=0.46;render();});
    render();
    return mark;
  }

  // Une droite = un point sur la surface des carrés moyens (mêmes données).
  const costSvg = byId('fig-cost');
  if (costSvg) {
    const P = Plot.create(costSvg, {
      width: 900, height: 455, x: [0, 150], y: [15, 110],
      xlabel: 'Expression de NTHL1', ylabel: 'Âge au diagnostic (ans)',
    });
    const points = D.age_points;
    const loss = (a, b) => points.reduce((sum, [x,y]) => sum + (y - a - b*x)**2, 0) / points.length;
    const aRange = ['min','max'].map(k => Number(byId('cost-t0')[k]));
    const bRange = ['min','max'].map(k => Number(byId('cost-t1')[k]));
    const mark = rotatableLoss(byId('fig-cost-surface'),aRange,bRange,loss, {
      prefix:'cost', title:'Surface du coût : d(θ₀, θ₁) (ans²)', zStep:200,
    });
    const pair = bindPair('cost', (a,b) => {
      const f = x => a+b*x;
      P.clear();
      points.forEach(([x,y]) => P.line(x,y,x,f(x),{ stroke:red, 'stroke-opacity':0.36 }));
      P.pts(points,{ fill:plum, 'fill-opacity':0.58 },4);
      P.fn(f,{ stroke:ink, 'stroke-width':3.5 });
      const z = loss(a,b);
      mark(a,b,z);
      byId('fig-cost-out').textContent = num(z,2) + ' ans²';
      byId('fig-cost-rmse').textContent = num(Math.sqrt(z),2) + ' ans';
    });
    const [sx,sy]=points.reduce(([s,t],[x,y])=>[s+x,t+y],[0,0]);
    const mx=sx/points.length, my=sy/points.length;
    const [cov,varX]=points.reduce(([s,t],[x,y])=>[s+(x-mx)*(y-my),t+(x-mx)**2],[0,0]);
    const slope=cov/varX;
    revealMinimum('cost',pair,[my-slope*mx,slope],(a,b)=>{
      const z=loss(a,b);
      return `Minimum : θ₀ = ${num(a,4)} · θ₁ = ${num(b,6)} · d = ${num(z,3)} ans² · RMSE = ${num(Math.sqrt(z),3)} ans`;
    });
  }

  // Animation pas à pas, avec la tangente recalculée à chaque itération.
  const gdSvg = byId('fig-gd');
  if (gdSvg) {
    const P = Plot.create(gdSvg, { width:900,height:490,x:[-3.9,5.5],y:[-0.8,24], xlabel:'Paramètre θ' });
    svgText(P.g.axes, 210, 47, 'Coût d(θ)', { 'font-weight': 650 });
    const f = t => (t-1)**2+1, slope = t => 2*(t-1);
    const start = -3, alpha = 0.17, maxSteps = 12;
    const history = [start];
    const step = byId('gd-step'), run = byId('gd-run');
    let timer = null, remaining = 0;
    const stop = () => { if (timer !== null) clearInterval(timer); timer = null; };
    const draw = () => {
      P.clear();
      P.fn(f,{stroke:plum,'stroke-width':4});
      history.forEach((t,k) => {
        const current = k === history.length-1, previous = history[k-1];
        if (k > history.length-6) {
          P.line(t-0.85,f(t)-0.85*slope(t),t+0.85,f(t)+0.85*slope(t),{
            stroke:current ? red : 'var(--ink-3)', 'stroke-dasharray':'7 5', 'stroke-width':current ? 3 : 1.8,
          });
          P.dot(t,f(t),current ? dotStyle : {fill:blue},current ? 9 : 5);
        }
        if (k && t-previous > 0.07) {
          P.line(previous,0,t,0,{stroke:blue,'stroke-width':2});
          P.line(t-0.065,0.22,t,0,{stroke:blue,'stroke-width':2});
          P.line(t-0.065,-0.22,t,0,{stroke:blue,'stroke-width':2});
        }
      });
      const t = history.at(-1);
      byId('gd-status').textContent = `Itération ${history.length-1} · θ = ${num(t,3)} · Coût = ${num(f(t),3)} · Pente = ${num(slope(t),3)}`;
      step.disabled = run.disabled = timer !== null || history.length > maxSteps;
    };
    const advance = () => {
      if (history.length <= maxSteps) { const t = history.at(-1); history.push(t-alpha*slope(t)); }
    };
    step.addEventListener('click', () => {advance(); draw();});
    run.addEventListener('click', () => {
      remaining = 6;
      const tick = () => { advance(); if (--remaining === 0 || history.length > maxSteps) stop(); draw(); };
      timer = setInterval(tick,640);
      tick();
    });
    byId('gd-reset').addEventListener('click', () => {stop(); history.splice(1); draw();});
    draw();
  }

  // Logistique : probabilité et surface du coût liées aux deux curseurs.
  const clsSvg = byId('fig-class');
  if (clsSvg) {
    const P = Plot.create(clsSvg, {
      width:900,height:455,x:[0,200],y:[-0.12,1.12],
      xlabel:'Expression de NKX2-1 (fenêtre ≤ 200)', ylabel:'Probabilité de LUSC', yticks:[0,0.25,0.5,0.75,1],
    });
    const lossSvg = byId('fig-class-loss');
    const aInput = byId('class-t0'), bInput = byId('class-t1');
    const [a0,a1,b0,b1] = [aInput.min,aInput.max,bInput.min,bInput.max].map(Number);
    const data = D.class_points;
    const loss = (a,b) => data.reduce((total,[x,y]) => {
      const signed = (1-2*y)*(a+b*x);
      return total + Math.max(0,signed) + Math.log1p(Math.exp(-Math.abs(signed)));
    },0)/data.length;
    const mark = rotatableLoss(lossSvg,[a0,a1],[b0,b1],loss, {prefix:'class', title:'Surface de log-loss : J(θ₀, θ₁)'});
    const pair = bindPair('class',(a,b) => {
      P.clear();
      P.line(0,0.5,200,0.5,{stroke:'var(--ink-3)','stroke-dasharray':'7 5'});
      for (const y of [0,1]) P.pts(data.filter(([x,c]) => c === y && x <= 200).map(([x]) => [x,y+((x*37)%7-3)*0.012]),
        { fill:y ? red : blue, 'fill-opacity':0.60 }, 4.7);
      P.fn(x => 1/(1+Math.exp(-(a+b*x))),{stroke:ink,'stroke-width':4});
      P.text(196,1.04,'LUSC (1)',{fill:red,'text-anchor':'end'});
      P.text(196,-0.09,'LUAD (0)',{fill:blue,'text-anchor':'end'});
      if (b !== 0 && -a/b >= 0 && -a/b <= 200) {
        const x = -a/b;
        P.line(x,0,x,0.5,{stroke:ink,'stroke-dasharray':'5 5'});
        P.dot(x,0.5,dotStyle,8);
      }
      const z=loss(a,b);
      mark(a,b,z);
      byId('class-loss-out').textContent = num(z,4);
    });
    revealMinimum('class',pair,logisticMinimum(data,loss),(a,b)=>
      `Minimum : θ₀ = ${num(a,4)} · θ₁ = ${num(b,6)} · log-loss = ${num(loss(a,b),4)}`);
  }

  const food = byId('fig-food-product');
  if (food) {
    const A = [[56,9,1],[0,28,29],[12,0,0],[0,0,100]], B = [[4,0],[4,0],[9,9]];
    const labels = ['Baguette','Emmental','Pomme','Huile d’olive'], columns = ['Total','Lipides'];
    const C = A.map(row => columns.map((_,j) => row.reduce((total,v,k) => total+v*B[k][j],0)));
    const row = byId('food-row'), col = byId('food-col');
    food.setAttribute('viewBox','0 0 900 320');
    const cell = (x,y,str,selected) => {
      if (selected) el('rect',{x,y,width:68,height:47,rx:5,fill:'var(--violet-tint)',stroke:plum,'stroke-width':2},food);
      svgText(food,x+34,y+32,str,{'text-anchor':'middle','font-weight':selected ? 700 : 400});
    };
    const draw = () => {
      const i = Number(row.value), j = Number(col.value);
      food.innerHTML = '';
      svgText(food,170,35,'A · Nutriments (g)');
      svgText(food,425,35,'B · Poids (kcal/g)');
      svgText(food,667,35,'AB · Énergie (kcal)');
      ['Gluc.','Prot.','Lip.'].forEach((s,k) => svgText(food,181+70*k,76,s,{'font-size':20,'text-anchor':'middle'}));
      columns.forEach((s,k) => {
        svgText(food,459+70*k,76,s,{'font-size':19,'text-anchor':'middle'});
        svgText(food,701+70*k,76,s,{'font-size':19,'text-anchor':'middle'});
      });
      svgText(food,388,201,'×',{'font-size':30});
      svgText(food,597,201,'=',{'font-size':30});
      A.forEach((r,h) => {
        svgText(food,7,125+51*h,labels[h],{'font-size':22});
        r.forEach((v,k) => cell(147+70*k,93+51*h,v,h === i));
        C[h].forEach((v,k) => cell(667+70*k,93+51*h,num(v),h === i && k === j));
      });
      B.forEach((r,h) => r.forEach((v,k) => cell(425+70*k,93+51*h,v,k === j)));
      const terms = A[i].map((v,k) => `${v} × ${B[k][j]}`).join(' + ');
      byId('food-calc').textContent = `${labels[i]} (${j ? "lipides" : "total"}) : ${terms} = ${num(C[i][j])} kcal`;
    };
    row.addEventListener('change',draw); col.addEventListener('change',draw); draw();
  }

  const nn = byId('fig-dense-nn');
  if (nn) {
    nn.setAttribute('viewBox','0 0 900 425');
    const inputs = [110,220,330], outputs = [155,285];
    const defs = el('defs',{},nn);
    const marker = el('marker',{id:'dense-arrow',viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:6,markerHeight:6,orient:'auto'},defs);
    el('path',{d:'M0 0 L10 5 L0 10 Z',fill:ink},marker);
    svgText(nn,147,40,'Entrées',{'text-anchor':'middle','font-weight':650});
    svgText(nn,741,40,'Scores de sortie',{'text-anchor':'middle','font-weight':650});
    inputs.forEach((y,i) => outputs.forEach((z,j) => {
      svgLine(nn,[178,y],[710,z],{stroke:j ? blue : plum,'stroke-width':3,'marker-end':'url(#dense-arrow)'});
      svgText(nn, j ? 550 : 319, y+(z-y)*(j ? 0.70 : 0.265)-7,
        'w'+['₁','₂','₃'][i]+['₁','₂'][j], {fill:j ? blue : plum,'font-size':22});
    }));
    inputs.forEach((y,i) => {
      el('circle',{cx:147,cy:y,r:30,fill:'var(--violet-tint)',stroke:ink,'stroke-width':2},nn);
      svgText(nn,147,y+9,['x₁','x₂','x₃'][i],{'text-anchor':'middle'});
    });
    outputs.forEach((y,j) => {
      el('circle',{cx:741,cy:y,r:30,fill:'var(--violet-tint)',stroke:j ? blue : plum,'stroke-width':3},nn);
      svgText(nn,741,y+9,j ? 'z₂' : 'z₁',{'text-anchor':'middle'});
    });
  }

  /* ---------------------------------------------------------------- 2. RMSE : 1 / 10 / 641 genes */
  const rmseSvg = document.getElementById('fig-rmse');
  if (rmseSvg) {
    const W = 880, H = 400, L = 90, R = 30, T = 30, B = 86;
    rmseSvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const rows = [
      { label: '1 gene', v: 9.3, kind: 'model' },
      { label: '10 genes', v: 9.2, kind: 'model' },
      { label: '641 genes', v: 41.6, kind: 'bad' },
      { label: 'age moyen', v: 9.6, kind: 'base' },
    ];
    const vmax = 46, bw = (W - L - R) / rows.length;
    const sy = v => H - B - (v / vmax) * (H - T - B);
    el('line', { x1: L, x2: W - R, y1: H - B, y2: H - B, stroke: 'var(--ink)', 'stroke-width': 2 }, rmseSvg);
    for (let v = 0; v <= 40; v += 10) {
      const y = sy(v);
      el('line', { x1: L - 6, x2: L, y1: y, y2: y, stroke: 'var(--ink)', 'stroke-width': 2 }, rmseSvg);
      el('text', { x: L - 12, y: y + 6, 'text-anchor': 'end', 'font-size': 18, fill: 'var(--ink)' }, rmseSvg).textContent = v + ' ans';
      el('line', { x1: L, x2: W - R, y1: y, y2: y, stroke: 'var(--rule)', 'stroke-width': 1 }, rmseSvg);
    }
    rows.forEach((r, i) => {
      const x = L + i * bw + bw * 0.18, w = bw * 0.64, y = sy(r.v);
      const fill = r.kind === 'bad' ? 'var(--red)' : r.kind === 'base' ? 'var(--ink-3, #8a8a8a)' : 'var(--plum)';
      el('rect', { x, y, width: w, height: H - B - y, fill, 'fill-opacity': r.kind === 'base' ? 0.45 : 0.9 }, rmseSvg);
      el('text', { x: x + w / 2, y: y - 10, 'text-anchor': 'middle', 'font-size': 20, fill: 'var(--ink)' }, rmseSvg)
        .textContent = r.v.toFixed(1).replace('.', ',') + ' ans';
      el('text', { x: x + w / 2, y: H - B + 30, 'text-anchor': 'middle', 'font-size': 18, fill: 'var(--ink)' }, rmseSvg)
        .textContent = r.label;
    });
    el('text', { x: L - 60, y: T - 6, 'font-size': 17, fill: 'var(--ink)' }, rmseSvg).textContent = 'RMSE sur le test';
  }

  /* ---------------------------------------------------------------- 3. sigmoide */
  const sigSvg = document.getElementById('fig-sigmoid');
  if (sigSvg) {
    const P = Plot.create(sigSvg, {
      width: 860, height: 430, x: [-8, 8], y: [-0.05, 1.05],
      xlabel: 'z = theta0 + theta1 x', ylabel: 'sigma(z)', xcount: 8, ycount: 5,
      yfmt: v => v.toFixed(1).replace('.', ','),
    });
    P.fn(z => 1 / (1 + Math.exp(-z)), { stroke: 'var(--plum)', 'stroke-width': 3.4 });
    P.line(-8, 0.5, 8, 0.5, { stroke: 'var(--ink-3, #8a8a8a)', 'stroke-width': 1.6, 'stroke-dasharray': '8 6' });
    P.line(0, -0.05, 0, 1.05, { stroke: 'var(--ink-3, #8a8a8a)', 'stroke-width': 1.2, 'stroke-dasharray': '4 5' });
    P.text(-7.6, 0.56, 'seuil 0,5', { 'font-size': 19, fill: 'var(--ink)' });
    P.text(0.35, 0.06, 'z = 0', { 'font-size': 19, fill: 'var(--ink)' });
    el('circle', { cx: P.sx(0), cy: P.sy(0.5), r: 8, fill: 'var(--red)' }, P.g.top);
  }

  /* ---------------------------------------------------------------- 5. transposee */
  function grid(svg, opts) {
    const { cols, rows, cell, gap, ox, oy, header, rowHeader } = opts;
    const g = [];
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) g.push([i, j]);
    return g;
  }
  const trSvg = document.getElementById('fig-transpose');
  if (trSvg) {
    const W = 880, H = 330;
    trSvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const A = [[1.2, 0.8, 0.4, 0.1], [0.9, 1.4, 0.6, 0.2], [0.3, 0.5, 1.1, 0.7]];
    const cols = ['#8e3b6b', '#2f6f8f', '#5b8c3e', '#a0602a'];
    const cw = 62, ch = 52, gap = 6;
    const drawM = (M, ox, oy, label, transposed) => {
      const rows = M.length, colsN = M[0].length;
      el('text', { x: ox, y: oy - 16, 'font-size': 20, fill: 'var(--ink)' }, trSvg).textContent = label;
      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < colsN; j++) {
          const x = ox + j * (cw + gap), y = oy + i * (ch + gap);
          el('rect', {
            x, y, width: cw, height: ch, rx: 6,
            fill: cols[j], 'fill-opacity': 0.16, stroke: cols[j], 'stroke-width': 2,
          }, trSvg);
          el('text', { x: x + cw / 2, y: y + ch / 2 + 7, 'text-anchor': 'middle', 'font-size': 19, fill: 'var(--ink)' }, trSvg)
            .textContent = String(M[i][j]).replace('.', ',');
        }
      }
    };
    // A (3 x 4) : colonnes colorees ; A^T (4 x 3) : les memes couleurs en lignes
    const ox1 = 70, oy1 = 70, ox2 = 470, oy2 = 70;
    el('text', { x: ox1, y: oy1 - 16, 'font-size': 21, fill: 'var(--ink)' }, trSvg).textContent = 'A';
    el('text', { x: ox2, y: oy2 - 16, 'font-size': 21, fill: 'var(--ink)' }, trSvg).textContent = 'A transposee';
    const AT = [[1.2, 0.9, 0.3], [0.8, 1.4, 0.5], [0.4, 0.6, 1.1], [0.1, 0.2, 0.7]];
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 4; j++) {
        const x = ox1 + j * (cw + gap), y = oy1 + i * (ch + gap);
        el('rect', { x, y, width: cw, height: ch, rx: 6, fill: cols[j], 'fill-opacity': 0.16, stroke: cols[j], 'stroke-width': 2 }, trSvg);
        el('text', { x: x + cw / 2, y: y + ch / 2 + 7, 'text-anchor': 'middle', 'font-size': 19, fill: 'var(--ink)' }, trSvg)
          .textContent = String(A[i][j]).replace('.', ',');
      }
    }
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 3; j++) {
        const x = ox2 + j * (cw + gap), y = oy2 + i * (ch + gap);
        el('rect', { x, y, width: cw, height: ch, rx: 6, fill: cols[i], 'fill-opacity': 0.16, stroke: cols[i], 'stroke-width': 2 }, trSvg);
        el('text', { x: x + cw / 2, y: y + ch / 2 + 7, 'text-anchor': 'middle', 'font-size': 19, fill: 'var(--ink)' }, trSvg)
          .textContent = String(AT[i][j]).replace('.', ',');
      }
    }
    el('text', { x: ox1 + 4.2 * (cw + gap) / 2, y: oy1 + 3 * (ch + gap) + 34, 'text-anchor': 'middle', 'font-size': 18, fill: 'var(--ink)' }, trSvg)
      .textContent = '3 lignes x 4 colonnes';
    el('text', { x: ox2 + 3.2 * (cw + gap) / 2, y: oy2 + 4 * (ch + gap) + 34, 'text-anchor': 'middle', 'font-size': 18, fill: 'var(--ink)' }, trSvg)
      .textContent = '4 lignes x 3 colonnes';
  }

})();
