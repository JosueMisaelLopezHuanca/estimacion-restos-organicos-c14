// --- Problema C-14 ---
function solveC14(){
  const T = parseFloat(document.getElementById('Thalf').value);
  const dT = parseFloat(document.getElementById('dThalf').value) || 0;
  const r = parseFloat(document.getElementById('r').value);
  const dr = parseFloat(document.getElementById('dr').value) || 0;

  const k = Math.log(0.5) / T;
  const dk = Math.abs(Math.log(0.5)) / (T*T) * dT;
  const t = Math.log(r) / k;
  const dt_dr = 1/(k * r);
  const dt_dk = -Math.log(r)/(k*k);
  const dt = Math.sqrt( (dt_dr*dr)**2 + (dt_dk*dk)**2 );

  const out = document.getElementById('c14out');
  out.innerHTML = `k = ${k.toExponential(6)} ± ${dk.toExponential(3)}<br>
Edad t = ${t.toFixed(2)} años ± ${dt.toFixed(2)} años`;
}

// --- Problema Enfriamiento ---
function numericPartial(fun, vname, vars){
  const eps = 1e-6;
  const v = Object.assign({}, vars);
  const orig = v[vname];
  const h = Math.max(eps, Math.abs(orig)*1e-6);
  v[vname] = orig + h;
  const fph = fun(v);
  v[vname] = orig - h;
  const fmh = fun(v);
  return (fph - fmh)/(2*h);
}

function solveCooling(){
  const Ts = parseFloat(document.getElementById('Ts').value);
  const dTs = parseFloat(document.getElementById('dTs').value) || 0;
  const Td = parseFloat(document.getElementById('Td').value);
  const dTd = parseFloat(document.getElementById('dTd').value) || 0;
  const T1 = parseFloat(document.getElementById('T1').value);
  const dT1 = parseFloat(document.getElementById('dT1').value) || 0;
  const T2 = parseFloat(document.getElementById('T2').value);
  const dT2 = parseFloat(document.getElementById('dT2').value) || 0;
  const dt_measure = 1.0;

  const numerator = (T1 - Ts);
  const denominator = (T2 - Ts);
  if(numerator<=0 || denominator<=0){
    document.getElementById('coolout').innerHTML = 'Error: (T - Ts) debe ser > 0';
    return;
  }
  const k = Math.log(numerator/denominator)/dt_measure;
  const t0 = - (1/k) * Math.log( (T1 - Ts) / (Td - Ts) );

  const fun_k = (v) => Math.log( (v.T1 - v.Ts)/(v.T2 - v.Ts) )/dt_measure;
  const fun_t0 = (v) => - (1 / fun_k(v)) * Math.log( (v.T1 - v.Ts)/(v.Td - v.Ts) );
  const vars = {Ts:Ts, Td:Td, T1:T1, T2:T2};

  const dk_dTs = numericPartial(fun_k,'Ts',vars);
  const dk_dT1 = numericPartial(fun_k,'T1',vars);
  const dk_dT2 = numericPartial(fun_k,'T2',vars);
  const dt0_dTs = numericPartial(fun_t0,'Ts',vars);
  const dt0_dTd = numericPartial(fun_t0,'Td',vars);
  const dt0_dT1 = numericPartial(fun_t0,'T1',vars);
  const dt0_dT2 = numericPartial(fun_t0,'T2',vars);

  const dk = Math.sqrt((dk_dTs*dTs)**2 + (dk_dT1*dT1)**2 + (dk_dT2*dT2)**2);
  const dt0 = Math.sqrt((dt0_dTs*dTs)**2 + (dt0_dTd*dTd)**2 + (dt0_dT1*dT1)**2 + (dt0_dT2*dT2)**2 + ( ( - (1/(k*k)) * Math.log((T1 - Ts)/(Td - Ts)) ) * dk )**2 );

  const out = document.getElementById('coolout');
  out.innerHTML = `k = ${k.toFixed(5)} /hr ± ${dk.toExponential(2)}<br>
Tiempo desde la muerte = ${t0.toFixed(3)} h ± ${dt0.toFixed(3)} h<br>
En minutos: ${(t0*60).toFixed(1)} ± ${(dt0*60).toFixed(1)} min`;
}

// --- Problema Huellas de Sucre (actualizado con años y millones de años) ---
function solveSucre(){
  const S0 = parseFloat(document.getElementById('S0').value);
  const dS0 = parseFloat(document.getElementById('dS0').value) || 0;
  const S = parseFloat(document.getElementById('S').value);
  const dS = parseFloat(document.getElementById('dS').value) || 0;
  const lambda = parseFloat(document.getElementById('lambda').value);
  const dlambda = parseFloat(document.getElementById('dlambda').value) || 0;

  if(S <= 0 || S0 <= 0 || lambda <= 0){
    document.getElementById('sucreout').innerHTML = 'Error: Todos los valores deben ser mayores a 0.';
    return;
  }

  const t = -Math.log(S / S0) / lambda;
  const dt_dS = -1 / (lambda * S);
  const dt_dS0 = 1 / (lambda * S0);
  const dt_dlambda = Math.log(S0 / S) / (lambda * lambda);

  const dt = Math.sqrt(
    (dt_dS * dS) ** 2 +
    (dt_dS0 * dS0) ** 2 +
    (dt_dlambda * dlambda) ** 2
  );

  const t_millones = t / 1e6;
  const dt_millones = dt / 1e6;

  const out = document.getElementById('sucreout');
  out.innerHTML = `
    <strong>Modelo:</strong> S(t) = S₀ · e<sup>−λt</sup><br>
    Tiempo estimado desde la formación: <br>
    <strong>t = ${t.toExponential(3)} años ± ${dt.toExponential(1)} años</strong><br>
    <strong>≈ ${t_millones.toFixed(2)} ± ${dt_millones.toFixed(2)} millones de años</strong>
  `;
}

// --- Ejecutar inicialmente ---
solveC14();
solveCooling();
solveSucre();
