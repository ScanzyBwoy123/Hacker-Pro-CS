/* Hacker Pro CS — wide multi-job cyber operations console (safe browser simulations) */
(() => {
  if (document.getElementById("hpc-console-style")) return;
  const style = document.createElement("style");
  style.id = "hpc-console-style";
  style.textContent = `
  #labWorkspace .card:has(.hpc-console){max-width:none;width:100%;padding:0;background:transparent;border:0;box-shadow:none}
  .hpc-console{width:100%;min-height:650px;background:#050b12;color:#dce9f7;border:1px solid #1b3448;border-radius:18px;overflow:hidden;font-family:Inter,ui-sans-serif,system-ui,sans-serif;box-shadow:0 22px 65px #0008}
  .hpc-top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:15px 20px;background:#0b1724;border-bottom:1px solid #1c354a;flex-wrap:wrap}
  .hpc-brand{display:flex;align-items:center;gap:12px}.hpc-mark{width:38px;height:38px;border:1px solid #18d99a;border-radius:10px;display:grid;place-items:center;color:#36f2b0;font-weight:900;font-size:19px;text-shadow:0 0 14px #1cf2aa}
  .hpc-brand strong{display:block;letter-spacing:1.8px;font-size:13px}.hpc-brand small{color:#7895ad;font-size:10px;letter-spacing:1.4px}
  .hpc-status{display:flex;gap:14px;align-items:center;color:#83a2b9;font:11px ui-monospace,monospace}.hpc-live{color:#4af0ae}.hpc-live:before{content:"";display:inline-block;width:7px;height:7px;background:#38eaa6;border-radius:50%;margin-right:7px;box-shadow:0 0 10px #38eaa6}
  .hpc-layout{display:grid;grid-template-columns:230px minmax(0,1fr);min-height:590px}
  .hpc-side{background:#08121d;border-right:1px solid #1b3448;padding:18px 12px}.hpc-side-label{font:10px ui-monospace,monospace;color:#5f819c;letter-spacing:1.5px;padding:8px 10px}
  .hpc-job{width:100%;display:flex;align-items:center;gap:10px;text-align:left;padding:12px 10px;border:1px solid transparent;border-radius:9px;background:transparent;color:#9db5c9;cursor:pointer;margin:3px 0;font-size:12px}
  .hpc-job:hover,.hpc-job.active{background:#102538;border-color:#1d5360;color:#e7fff7}.hpc-job.active{box-shadow:inset 3px 0 #27e7a5}.hpc-job-icon{width:25px;height:25px;display:grid;place-items:center;border-radius:7px;background:#142b3b;color:#42e9ae;font:12px ui-monospace,monospace}
  .hpc-job small{display:block;color:#5e829b;font-size:10px;margin-top:3px}.hpc-side-note{margin:20px 5px 0;padding:12px;border:1px solid #253b4c;border-radius:9px;color:#7592a8;font-size:10px;line-height:1.6}
  .hpc-main{min-width:0;padding:20px;background:radial-gradient(ellipse at 85% 0%,#0c2532 0%,#07111c 45%,#050b12 100%)}
  .hpc-heading{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap;margin-bottom:16px}.hpc-heading h2{font-size:21px;margin:0 0 5px;color:#f0f7ff}.hpc-heading p{font-size:11px;color:#7896ad;margin:0}.hpc-chip{font:10px ui-monospace,monospace;border:1px solid #245344;color:#4ae9ae;padding:6px 9px;border-radius:30px}
  .hpc-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:15px}.hpc-metric{padding:12px;background:#0b1b29;border:1px solid #1b3548;border-radius:10px}.hpc-metric span{display:block;color:#6f8da5;font:9px ui-monospace,monospace;letter-spacing:1px}.hpc-metric strong{display:block;font:19px ui-monospace,monospace;color:#48eab0;margin-top:5px}
  .hpc-workgrid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(260px,.75fr);gap:13px}.hpc-window{min-width:0;background:#03090f;border:1px solid #20394b;border-radius:12px;overflow:hidden}.hpc-windowbar{display:flex;justify-content:space-between;align-items:center;padding:10px 13px;background:#0b1925;border-bottom:1px solid #1a3040;color:#86a4bb;font:10px ui-monospace,monospace}.hpc-dots{display:flex;gap:5px}.hpc-dots i{width:7px;height:7px;border-radius:50%;background:#294354}.hpc-screen{padding:14px;min-height:260px;color:#9debc9;font:11px/1.8 ui-monospace,SFMono-Regular,monospace;white-space:pre-wrap;overflow-wrap:anywhere;max-height:390px;overflow:auto}.hpc-screen .dim{color:#56758b}.hpc-screen .ok{color:#48eab0}.hpc-screen .warn{color:#f2c76b}.hpc-screen .bad{color:#ff7789}
  .hpc-controls{padding:14px}.hpc-controls h3{font-size:12px;color:#d7e7f5;margin:0 0 9px}.hpc-controls p{font-size:10px;color:#7894a9;line-height:1.6}.hpc-input{width:100%;box-sizing:border-box;background:#07131e;color:#dfffee;border:1px solid #29465b;border-radius:8px;padding:10px;font:11px ui-monospace,monospace;margin:5px 0 10px}.hpc-btn{border:1px solid #1d8669;background:#0b3b32;color:#aaffdf;border-radius:8px;padding:9px 12px;font-size:11px;font-weight:700;cursor:pointer;margin:3px}.hpc-btn:hover{background:#105746}.hpc-btn.secondary{background:#102131;border-color:#294356;color:#a9c2d5}.hpc-btn:disabled{opacity:.45;cursor:not-allowed}.hpc-log{border-top:1px solid #1b3446;margin-top:12px;padding-top:10px;color:#7393a9;font:10px/1.7 ui-monospace,monospace;max-height:125px;overflow:auto}
  .hpc-bottom{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:13px 20px;background:#08131e;border-top:1px solid #1b3448}.hpc-bottom small{color:#6e8ba1;font-size:10px}.hpc-progress{height:4px;background:#172c3c;border-radius:9px;overflow:hidden;margin-top:10px}.hpc-progress span{display:block;height:100%;width:0;background:#34e6a6;transition:width .2s}
  @media(max-width:850px){.hpc-layout{grid-template-columns:1fr}.hpc-side{border-right:0;border-bottom:1px solid #1b3448;display:flex;gap:5px;overflow-x:auto;padding:9px}.hpc-side-label,.hpc-side-note{display:none}.hpc-job{min-width:145px;margin:0}.hpc-workgrid{grid-template-columns:1fr}.hpc-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.hpc-main{padding:13px}}
  @media(max-width:430px){.hpc-status{width:100%;justify-content:space-between}.hpc-metric strong{font-size:16px}.hpc-console{border-radius:12px}}
  `;
  document.head.appendChild(style);
  const jobs = [
    {id:"password",icon:"01",name:"Password Audit",sub:"Credential hygiene",title:"Password Security Audit",desc:"Inspect a fictional password sample and compare defensive controls.",run:"audit"},
    {id:"logs",icon:"02",name:"Log Investigation",sub:"Event analysis",title:"Security Log Investigation",desc:"Inspect a prepared event stream and identify suspicious activity.",run:"logs"},
    {id:"network",icon:"03",name:"Network Mapper",sub:"Lab topology",title:"Network Discovery Console",desc:"Map a fictional private lab network. No real network scanning is performed.",run:"network"},
    {id:"hash",icon:"04",name:"Hash Workbench",sub:"Integrity concepts",title:"File Integrity Workbench",desc:"Compare sample file fingerprints and learn how integrity checks work.",run:"hash"}
  ];
  let active="password",completed=new Set(),runs=0;
  const samples={logs:["[09:14:02] AUTH  user=student  result=SUCCESS  src=10.0.0.14","[09:14:18] AUTH  user=admin  result=FAIL  src=10.0.0.88","[09:14:22] AUTH  user=admin  result=FAIL  src=10.0.0.88","[09:14:27] AUTH  user=admin  result=FAIL  src=10.0.0.88","[09:15:03] FIREWALL  outbound=BLOCKED  dst=203.0.113.9","[09:16:41] AUTH  user=student  result=SUCCESS  src=10.0.0.14"]};
  function el(id){return document.getElementById(id)}
  function screen(lines){const node=el("hpc-screen");if(node)node.textContent=lines.join("\n");}
  function header(job){return ["HACKER PRO CS // OPERATIONS CONSOLE","SESSION: LOCAL-SIMULATION    ACCESS: TRAINING    NETWORK: ISOLATED","────────────────────────────────────────────────────────────","$ job --"+job.run,""]; }
  function render(){
    const host=el("labWorkspace");if(!host)return;
    host.innerHTML='<div class="hpc-console"><div class="hpc-top"><div class="hpc-brand"><div class="hpc-mark">⌘</div><div><strong>HACKER PRO <span style="color:#39e9aa">CS</span></strong><small>CYBER OPERATIONS ENVIRONMENT</small></div></div><div class="hpc-status"><span class="hpc-live">SYSTEM ONLINE</span><span>MODE: SAFE LAB</span><span id="hpc-clock">SESSION 00:00</span></div></div><div class="hpc-layout"><aside class="hpc-side"><div class="hpc-side-label">WORKSPACES / JOB QUEUE</div><div id="hpc-joblist"></div><div class="hpc-side-note">TRAINING MODE<br>All targets and events are fictional. Actions run inside this page and do not touch external systems.</div></aside><main class="hpc-main"><div class="hpc-heading"><div><h2 id="hpc-title">Password Security Audit</h2><p id="hpc-desc">Inspect a fictional password sample and compare defensive controls.</p></div><span class="hpc-chip">● SANDBOX ACTIVE</span></div><div class="hpc-metrics"><div class="hpc-metric"><span>ACTIVE JOBS</span><strong id="hpc-active">04</strong></div><div class="hpc-metric"><span>COMPLETED TASKS</span><strong id="hpc-done">00</strong></div><div class="hpc-metric"><span>COMMAND RUNS</span><strong id="hpc-runs">00</strong></div><div class="hpc-metric"><span>ENVIRONMENT</span><strong style="font-size:13px">ISOLATED</strong></div></div><div class="hpc-workgrid"><section class="hpc-window"><div class="hpc-windowbar"><span><span class="hpc-dots"><i></i><i></i><i></i></span> &nbsp; TERMINAL / OUTPUT</span><span id="hpc-jobstate">READY</span></div><div class="hpc-screen" id="hpc-screen" aria-live="polite"></div><div class="hpc-progress"><span id="hpc-progress"></span></div></section><section class="hpc-window"><div class="hpc-windowbar"><span>JOB CONTROLS</span><span>INPUT / ACTION</span></div><div class="hpc-controls" id="hpc-controls"></div></section></div></main></div><div class="hpc-bottom"><small>HPC LAB KERNEL · Browser simulation · No external traffic</small><div><button class="hpc-btn secondary" id="hpc-reset">Reset workspace</button><button class="hpc-btn" id="hpc-complete">Mark job complete</button></div></div></div>';
    el("hpc-joblist").innerHTML=jobs.map(j=>'<button class="hpc-job '+(j.id===active?'active':'')+'" data-job="'+j.id+'"><span class="hpc-job-icon">'+j.icon+'</span><span>'+j.name+'<small>'+j.sub+'</small></span></button>').join("");
    document.querySelectorAll(".hpc-job").forEach(b=>b.onclick=()=>{active=b.dataset.job;renderJob();document.querySelectorAll(".hpc-job").forEach(x=>x.classList.toggle("active",x.dataset.job===active));});
    el("hpc-reset").onclick=()=>{completed.clear();runs=0;render();};
    el("hpc-complete").onclick=()=>{completed.add(active);el("hpc-done").textContent=String(completed.size).padStart(2,"0");el("hpc-jobstate").textContent="COMPLETED";if(completed.size===jobs.length)finishLab("Password Security Lab");};
    renderJob();
  }
  function renderJob(){
    const j=jobs.find(x=>x.id===active);el("hpc-title").textContent=j.title;el("hpc-desc").textContent=j.desc;el("hpc-done").textContent=String(completed.size).padStart(2,"0");el("hpc-runs").textContent=String(runs).padStart(2,"0");el("hpc-jobstate").textContent="READY";el("hpc-progress").style.width=completed.has(active)?"100%":"0%";
    screen(header(j).concat(["[OK] Workspace initialized.","[OK] Safe simulation profile loaded.","[READY] Awaiting operator input.","","Select an action in the JOB CONTROLS panel."]));
    const c=el("hpc-controls");
    if(active==="password")c.innerHTML='<h3>Interactive password test</h3><p>Enter a made-up password. It stays in this browser tab. The lab checks only a small, safe demonstration candidate list.</p><label for="hpc-pass" style="display:block;color:#8ba9bf;font-size:10px">FICTIONAL TEST PASSWORD</label><input class="hpc-input" id="hpc-pass" type="password" autocomplete="off" placeholder="Create a sample password"><label for="hpc-method" style="display:block;color:#8ba9bf;font-size:10px">SIMULATION METHOD</label><select class="hpc-input" id="hpc-method"><option value="dictionary">Common-password dictionary</option><option value="patterns">Predictable pattern examples</option></select><button class="hpc-btn" id="hpc-attack">RUN ATTACK</button><button class="hpc-btn secondary" id="hpc-stop" disabled>STOP</button><button class="hpc-btn secondary" id="hpc-clear">RESET TEST</button><div class="hpc-log" id="hpc-mini">Ready. No real account or network is contacted.</div>';
    if(active==="logs")c.innerHTML='<h3>Prepared event stream</h3><p>Run the analysis job against the supplied fictional authentication and firewall events.</p><button class="hpc-btn" id="hpc-logs">ANALYZE EVENT LOG</button><button class="hpc-btn secondary" id="hpc-filter">SHOW FAILED LOGINS</button><div class="hpc-log" id="hpc-mini">Dataset: training-auth.log · 6 events</div>';
    if(active==="network")c.innerHTML='<h3>Fictional lab topology</h3><p>Discover hosts from a preloaded private training map. This does not scan your Wi-Fi or internet.</p><button class="hpc-btn" id="hpc-map">DISCOVER LAB HOSTS</button><button class="hpc-btn secondary" id="hpc-routes">INSPECT ROUTES</button><div class="hpc-log" id="hpc-mini">Scope: 10.10.0.0/24 · simulated</div>';
    if(active==="hash")c.innerHTML='<h3>Integrity comparison</h3><p>Compare known sample fingerprints to identify whether a training file has changed.</p><button class="hpc-btn" id="hpc-hash">VERIFY SAMPLE FILES</button><button class="hpc-btn secondary" id="hpc-explain">EXPLAIN HASHING</button><div class="hpc-log" id="hpc-mini">Dataset: 3 fictional file records</div>';
    bindJob(j);
  }
  function output(lines,progress=100){runs++;el("hpc-runs").textContent=String(runs).padStart(2,"0");el("hpc-jobstate").textContent="JOB FINISHED";el("hpc-progress").style.width=progress+"%";screen(header(jobs.find(x=>x.id===active)).concat(lines));}
  function bindJob(j){
    if(j.id==="password"){
      const pass=el("hpc-pass"), method=el("hpc-method"), run=el("hpc-attack"), stop=el("hpc-stop"), clear=el("hpc-clear"), mini=el("hpc-mini");
      const dictionary=["123456","password","123456789","qwerty","password123","admin123","welcome1","letmein","iloveyou","abc123","monkey","dragon"];
      const patterns=["Summer2026!","Welcome123!","Name@123","Password@1","January2026","Admin@123","Football2026!","Qwerty123!","Student@123","Monday2026!","Hello@123","ChangeMe2026!"];
      let timer=null, attempts=[], position=0, target="";
      function stopRun(message){if(timer!==null)clearInterval(timer);timer=null;run.disabled=false;stop.disabled=true;if(message)mini.textContent=message;el("hpc-jobstate").textContent="STOPPED";}
      run.onclick=()=>{
        if(timer!==null)return;
        target=pass.value;
        if(!target){mini.textContent="ERROR: Enter a fictional sample password first.";pass.focus();return;}
        if(target.length>64){mini.textContent="ERROR: Use a sample of 64 characters or fewer.";return;}
        attempts=method.value==="dictionary"?dictionary:patterns;position=0;
        run.disabled=true;stop.disabled=false;el("hpc-progress").style.width="0%";el("hpc-jobstate").textContent="RUNNING";
        const title=method.value==="dictionary"?"common-password dictionary":"predictable-pattern examples";
        const lines=header(jobs.find(x=>x.id===active)).concat(["[JOB] local-password-guess-simulation","[SCOPE] One fictional sample entered by you","[METHOD] "+title,"[SAFETY] Candidate checks run only in this browser tab.","","[START] Beginning controlled candidate checks…"]);
        screen(lines);mini.textContent="Simulation running · 0 / "+attempts.length+" candidates";
        timer=setInterval(()=>{
          const candidate=attempts[position];
          const matched=candidate===target;
          lines.push("[TRY "+String(position+1).padStart(2,"0")+"] "+candidate+"  ->  "+(matched?"MATCH":"NO MATCH"));
          position++;
          screen(lines);el("hpc-progress").style.width=Math.round(position/attempts.length*100)+"%";
          mini.textContent="Attempts: "+position+" / "+attempts.length;
          if(matched){
            stopRun("MATCH FOUND · This sample appears in the selected demonstration list.");
            lines.push("","[RESULT] The sample was found in "+position+" candidate checks.","[LESSON] Predictable passwords can be guessed. Use a long, unique passphrase and enable MFA.");
            screen(lines);el("hpc-jobstate").textContent="MATCH FOUND";el("hpc-progress").style.width="100%";
          } else if(position>=attempts.length){
            stopRun("NOT FOUND · The sample was not in this small list; this does not prove it is strong.");
            lines.push("","[RESULT] No match in "+attempts.length+" demonstration candidates.","[LIMIT] This is not a real cracking engine and cannot estimate real-world crack time.","[LESSON] Prefer long, unique passwords generated by a password manager; enable MFA.");
            screen(lines);el("hpc-jobstate").textContent="NO MATCH";el("hpc-progress").style.width="100%";
          }
        },260);
      };
      stop.onclick=()=>stopRun("Stopped by operator · partial candidate checks shown above.");
      clear.onclick=()=>{stopRun();pass.value="";position=0;el("hpc-progress").style.width="0%";el("hpc-jobstate").textContent="READY";mini.textContent="Test reset. Enter a new fictional sample.";screen(header(jobs.find(x=>x.id===active)).concat(["[OK] Test state cleared.","[READY] Awaiting a new fictional sample."]));};
    }
    if(j.id==="logs"){
      el("hpc-logs").onclick=()=>output(["[JOB] analyze training-auth.log","[INFO] Loaded 6 prepared events.","[OK] Successful student sign-ins: 2","[WARN] Failed admin sign-ins: 3 from the same fictional source.","[WARN] Blocked outbound connection: documentation-only test address.","[ASSESSMENT] Repeated failed admin authentication warrants review.","[RECOMMEND] Rate limiting, MFA, alerting, and account lockout policy.","[DONE] Event analysis complete."]);
      el("hpc-filter").onclick=()=>output(["[FILTER] result=FAIL","[09:14:18] user=admin src=10.0.0.88","[09:14:22] user=admin src=10.0.0.88","[09:14:27] user=admin src=10.0.0.88","[SUMMARY] 3 repeated failures. Investigate the account and source in a real authorised environment."]);
    }
    if(j.id==="network"){
      el("hpc-map").onclick=()=>output(["[JOB] lab-discovery --scope 10.10.0.0/24 --simulation","[DISCOVERED] 10.10.0.1  gateway-lab  [UP]","[DISCOVERED] 10.10.0.10 student-workstation  [UP]","[DISCOVERED] 10.10.0.20 training-web  [UP]","[DISCOVERED] 10.10.0.30 log-server  [UP]","[INFO] 3 fictional hosts + gateway in preloaded dataset.","[DONE] Discovery complete. No packets were sent."]);
      el("hpc-routes").onclick=()=>output(["[JOB] route-table --simulation","DESTINATION       GATEWAY          INTERFACE","10.10.0.0/24      on-link           lab0","0.0.0.0/0         10.10.0.1         lab0","[NOTE] These are illustrative routes, not your device's network settings."]);
    }
    if(j.id==="hash"){
      el("hpc-hash").onclick=()=>output(["[JOB] integrity-check --training-files","[CHECK] policy.txt   expected=7A91... actual=7A91...  [MATCH]","[CHECK] users.csv    expected=19BC... actual=19BC...  [MATCH]","[CHECK] config.json  expected=2F10... actual=8D44...  [CHANGED]","[ALERT] config.json fingerprint differs from baseline.","[RECOMMEND] Verify the source and inspect authorised change records.","[DONE] 2 unchanged · 1 changed. Fingerprints are illustrative."]);
      el("hpc-explain").onclick=()=>output(["[CONCEPT] A cryptographic hash maps file content to a fixed-length fingerprint.","[PROPERTY] A small content change should produce a different digest.","[USE] Integrity checks help detect unexpected file changes.","[LIMIT] A matching hash alone does not prove a file is safe or trustworthy."]);
    }
  }
  const originalOpenLab=window.openLab;
  window.openLab=function(type){if(type==="password"){render();el("labWorkspace")?.scrollIntoView({behavior:"smooth",block:"start"});return;}if(typeof originalOpenLab==="function")return originalOpenLab(type);};
})();