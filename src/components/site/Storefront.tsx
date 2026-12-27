import { useId, useState, type FormEvent } from "react";
import emblemUrl from "@/assets/claralign-emblem.png";
import { planFocus, type FocusTask, type Priority } from "./focusBudget";
import "./storefront.css";
import { storefrontFaq } from "./storefrontFaq";

const initialTasks: FocusTask[] = [
  { id: 1, name: "Finish project update", hours: 2, priority: "High" },
  { id: 2, name: "Review next week's priorities", hours: 1.5, priority: "High" },
  { id: 3, name: "Organize reference notes", hours: 2, priority: "Normal" },
];
function hours(n: number) { return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(n) + "h"; }
function FocusBudget() {
  const baseId = useId();
  const [total, setTotal] = useState("8");
  const [fixed, setFixed] = useState("3");
  const [buffer, setBuffer] = useState("20");
  const [tasks, setTasks] = useState<FocusTask[]>(initialTasks);
  const [counter, setCounter] = useState(4);
  const [result, setResult] = useState<ReturnType<typeof planFocus> | null>(null);
  const [notice, setNotice] = useState("");
  const [copyState, setCopyState] = useState("");
  function changeTask(id:number, changes:Partial<FocusTask>) { setTasks(t => t.map(x => x.id === id ? {...x,...changes}:x)); setResult(null); setCopyState(""); }
  function reset() { setTotal("8");setFixed("3");setBuffer("20");setTasks(initialTasks.map(x=>({...x})));setCounter(4);setResult(null);setNotice("");setCopyState(""); }
  function calculate(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setNotice(""); setCopyState("");
    try {
      if (![total,fixed,buffer].every(t => t.trim() !== "")) throw new Error("Fill in the available hours, commitments and buffer.");
      if (tasks.some(t => !t.name.trim())) throw new Error("Name each task, or remove the empty row.");
      const r = planFocus(Number(total), Number(fixed), Number(buffer), tasks.map(t=>({...t,name:t.name.trim()})));
      setResult(r);
    } catch (err) { setResult(null); setNotice(err instanceof Error ? err.message : "Please check the entries."); }
  }
  function report() {
    if (!result) return "";
    const list=(x:FocusTask[])=>x.length?x.map(t=>"- "+t.name+" ("+hours(t.hours)+")").join("\n"):"- None";
    return "Claralign Focus Budget\nAvailable focus: "+hours(result.usable)+"\nPlanned: "+hours(result.assigned)+"\nUnassigned: "+hours(result.remaining)+"\n\nFits\n"+list(result.planned)+"\n\nDefer\n"+list(result.deferred);
  }
  async function copy() { try { await navigator.clipboard.writeText(report()); setCopyState("Copied to clipboard."); } catch { setCopyState("Clipboard unavailable. Use Download instead."); } }
  function download() { const url=URL.createObjectURL(new Blob([report()],{type:"text/plain"}));const a=document.createElement("a");a.href=url;a.download="Claralign-Focus-Budget.txt";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30_000); }
  return <section className="ca-focus" id="focus">
    <div className="ca-section-header"><div><p className="ca-kicker">Free tool</p><h2>Find your focus.</h2><p>See how much time you actually have, and make room for the most important work.</p></div><span className="ca-pill">No account required</span></div>
    <div className="ca-calculator">
      <form onSubmit={calculate} className="ca-form">
        <h3>Build your plan</h3><p>Choose a day or week, then use the same period for every entry.</p>
        <div className="ca-fields">
          <label htmlFor={baseId+"total"}>Hours available<input id={baseId+"total"} type="number" inputMode="decimal" min="0" max="168" step="0.25" value={total} required onChange={e=>{setTotal(e.target.value);setResult(null)}}/></label>
          <label htmlFor={baseId+"fixed"}>Fixed commitments<input id={baseId+"fixed"} type="number" inputMode="decimal" min="0" max="168" step="0.25" value={fixed} required onChange={e=>{setFixed(e.target.value);setResult(null)}}/></label>
          <label htmlFor={baseId+"buffer"}>Buffer (%)<input id={baseId+"buffer"} type="number" inputMode="numeric" min="0" max="100" value={buffer} required onChange={e=>{setBuffer(e.target.value);setResult(null)}}/></label>
        </div><div className="ca-task-heading"><h3>Your tasks</h3><button type="button" className="ca-text" onClick={reset}>Reset example</button></div>
        <div className="ca-task-list">{tasks.map((task,i)=><div className="ca-task" key={task.id}>
          <label className="ca-task-name">Task {i+1}<input value={task.name} maxLength={120} required onChange={e=>changeTask(task.id,{name:e.target.value})} placeholder="Name the task"/></label>
          <label>Hours<input aria-label={"Hours for task "+(i+1)} type="number" inputMode="decimal" value={Number.isFinite(task.hours)?task.hours:""} min="0.25" max="168" step="0.25" required onChange={e=>changeTask(task.id,{hours:e.target.value===""?NaN:Number(e.target.value)})}/></label>
          <label>Priority<select aria-label={"Priority for task "+(i+1)} value={task.priority} onChange={e=>changeTask(task.id,{priority:e.target.value as Priority})}><option>High</option><option>Normal</option><option>Low</option></select></label>
          <button type="button" className="ca-remove" aria-label={"Remove task "+(i+1)} onClick={()=>{setTasks(t=>t.filter(x=>x.id!==task.id));setResult(null);setCopyState("")}}>×</button>
        </div>)}</div>
        <div className="ca-form-actions"><button type="button" className="ca-secondary" disabled={tasks.length>=25} onClick={()=>{setTasks(t=>[...t,{id:counter,name:"",hours:1,priority:"Normal"}]);setCounter(c=>c+1);setResult(null);setCopyState("")}}>+ Add task</button><button className="ca-primary" type="submit">Calculate my plan</button></div>
        {notice&&<p role="alert" className="ca-error">{notice}</p>}
      </form>
      <div className="ca-result" aria-live="polite">
        {result?<><p className="ca-kicker">Your focus budget</p><div className="ca-stat">{hours(result.usable)}</div><p>available for focused work</p><div className="ca-meter" role="img" aria-label={hours(result.assigned)+" planned out of "+hours(result.usable)}><span style={{width:result.usable?100*result.assigned/result.usable+"%":"0%"}}/></div><p className="ca-meter-caption">{hours(result.assigned)} planned · {hours(result.remaining)} unassigned</p>
        <h3>Fits your plan</h3>{result.planned.length?<ul>{result.planned.map(t=><li key={t.id}>{t.name}<strong>{hours(t.hours)}</strong></li>)}</ul>:<p>No tasks fit the current budget.</p>}
        <h3>Consider deferring</h3>{result.deferred.length?<ul>{result.deferred.map(t=><li key={t.id}>{t.name}<strong>{hours(t.hours)}</strong></li>)}</ul>:<p>Everything fits.</p>}
        <div className="ca-form-actions"><button type="button" className="ca-secondary" onClick={copy}>Copy plan</button><button type="button" className="ca-secondary" onClick={download}>Download plan</button></div>{copyState&&<p role="status">{copyState}</p>}</>:<div className="ca-result-empty"><div className="ca-orbit" aria-hidden="true"><span/><span/><span/></div><h3>A plan that fits your life.</h3><p>Calculate your plan to see what fits, what can wait and how much time is left.</p></div>}
      </div>
    </div><p className="ca-private">Calculations stay in this browser. No task details are sent to Claralign. Don't enter confidential or sensitive information.</p>
  </section>
}
export function Storefront() {
  return <div className="ca-store">
    <a className="ca-skip" href="#main">Skip to content</a><header className="ca-header"><div className="ca-wrap ca-nav"><a className="ca-brand" href="/"><img width={42} height={42} fetchPriority="high" src={emblemUrl} alt=""/>Claralign</a><nav aria-label="Main navigation"><a href="#focus">Free tool</a><a href="#desk">Desk</a><a href="#pricing">Pricing</a><a href="#support">Support</a></nav></div></header>
    <main id="main" className="ca-wrap">
      <section className="ca-hero"><div><h1>Clarity for<br/>what’s next.</h1><p>Practical, thoughtfully designed tools that make your workday feel a little more manageable.</p><a className="ca-primary" href="#focus">Try Focus Budget <span aria-hidden="true">→</span></a></div><div className="ca-hero-art" aria-label="Illustration of a weekly focus plan"><div className="ca-art-sheet"><div className="ca-art-top"><span>Focus Budget</span><span> Your plan</span></div><span className="ca-art-number">4h</span><span>available for focused work</span><div className="ca-art-meter"><span/></div><p>Fits your plan</p><div className="ca-art-row"><span>Finish project update</span><b>2h</b></div><div className="ca-art-row"><span>Review priorities</span><b>1.5h</b></div><div className="ca-art-bottom"><span>Time remaining</span><b>0.5h</b></div></div></div></section>
      <FocusBudget/>
      <section className="ca-desk" id="desk"><div className="ca-desk-copy"><p className="ca-kicker">In development</p><h2>Claralign Desk.</h2><p>One calm workspace for actions, decisions, weekly plans and progress updates.</p><ul><li>Know what needs attention.</li><li>Keep decisions and responsibilities together.</li><li>Create a clear update from your workspace.</li></ul><p className="ca-status">Desk is being tested. Purchases are not available yet.</p><a className="ca-secondary" href="mailto:info@claralign.com?subject=Claralign%20Desk%20feedback">Ask about Desk</a></div><div className="ca-desk-art"><div className="ca-window" aria-label="Illustration of the Desk design"><div className="ca-rail"><strong>Desk</strong><span>Overview</span><span>Actions</span><span>Decisions</span><span>Weekly plan</span><span>Recap</span></div><div className="ca-window-body"><h3>Your workspace</h3><div className="ca-mini-metrics"><div>Open<b>4</b></div><div>Attention<b>3</b></div><div>Complete<b>1</b></div></div><div className="ca-mini-list"><b>Needs attention</b><p>Review the launch checklist<small>Due today</small></p><p>Confirm the delivery date<small>Owner missing</small></p></div></div></div><p className="ca-caption">Illustrative view of Claralign Desk</p></div></section>
      <section className="ca-pricing" id="pricing" aria-labelledby="pricing-heading"><div className="ca-section-header"><div><p className="ca-kicker">Simple pricing</p><h2 id="pricing-heading">Choose the tools you need.</h2><p>Start with the free planner. Desk is still in private testing.</p></div></div><div className="ca-plan-grid"><article className="ca-plan"><p className="ca-kicker">Available now</p><h3>Focus Budget</h3><p className="ca-plan-price">$0 <span>Free</span></p><ul><li>Calculate your available focus time.</li><li>Prioritize tasks and see what fits or should wait.</li><li>Copy or download your plan. No account needed.</li></ul><a className="ca-primary" href="#focus">Try Focus Budget</a></article><article className="ca-plan"><p className="ca-kicker">In private testing</p><h3>Claralign Desk</h3><p className="ca-plan-price">$29 <span>USD · planned one-time price</span></p><ul><li>Personal workspace for actions, decisions and weekly plans.</li><li>Day brief, meeting-note review, follow-up agenda and progress recap.</li><li>Browser-local workspace and password-encrypted portable backup planned for release.</li></ul><p className="ca-status">Planned features and price are subject to final release testing. No subscription or automatic renewal planned. Not available to buy; no payment or pre-order accepted.</p></article></div></section>
      <section className="ca-faq" id="support"><h2>Good to know.</h2>{storefrontFaq.map(({question,answer}) => <details key={question}><summary>{question}</summary><p>{question === "How can I get help?" ? <>Email <a href="mailto:info@claralign.com">info@claralign.com</a>. Questions and suggestions are welcome.</> : answer}</p></details>)}</section>
    </main><footer className="ca-footer"><div className="ca-wrap"><div><strong>Claralign</strong><p>Clarity for what’s next.</p></div><nav className="ca-policy-links" aria-label="Footer links"><a href="#pricing">Pricing</a><a href="/terms.html">Terms of Service</a><a href="/privacy.html">Privacy Policy</a><a href="/refunds.html">Refunds &amp; cancellations</a><a href="mailto:info@claralign.com">Contact</a></nav></div></footer>
  </div>
}
