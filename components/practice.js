/* Print-first worksheet and exam generator; no on-screen questions. */
(() => {
  const app=window.GOB, engine=window.GOBQuestions;
  const ASSIGNMENT_COUNT=15, MIDTERM_PER_CHAPTER=5, FINAL_PER_CHAPTER=4;
  const el=(name,text,attrs={})=>{const n=document.createElement(name);if(text!==null)n.textContent=text;for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;};
  const NS='http://www.w3.org/1998/Math/MathML';
  const hi='⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ',lo='₀₁₂₃₄₅₆₇₈₉₊₋ₙ',base='0123456789+−n';
  const normal=(s,alphabet)=>Array.from(s,c=>base[alphabet.indexOf(c)]??c).join('');
  const m=(kind,text)=>{const n=document.createElementNS(NS,kind);if(text!=null)n.textContent=text;return n;};
  function mathRow(value){
    const row=m('mrow');const text=value.replace(/\^([−-]?\d+)/g,(_,x)=>Array.from(x,c=>hi[base.indexOf(c==='-'?'−':c)]??c).join(''));
    const re=/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]+|[₀₁₂₃₄₅₆₇₈₉₊₋ₙ]+|\d+(?:\.\d*)?|\.\d+|[A-Za-z]+|\s+|./gu;
    for(const t of text.match(re)||[]){
      if(/^\s+$/.test(t)){const sp=m('mspace');sp.setAttribute('width','.18em');row.append(sp);continue;}
      if(hi.includes(t[0])||lo.includes(t[0])){const alphabet=hi.includes(t[0])?hi:lo;let prev=row.lastElementChild;if(prev&&prev.localName==='mspace'){prev.remove();prev=row.lastElementChild;}if(!prev){row.append(m('mtext',t));continue;}const script=m(alphabet===hi?'msup':'msub');if(alphabet===hi&&prev.localName==='msub'){const both=m('msubsup');const [a,b]=Array.from(prev.children);both.append(a,b,mathRow(normal(t,alphabet)));prev.replaceWith(both);}else{prev.replaceWith(script);script.append(prev,mathRow(normal(t,alphabet)));}continue;}
      if(/^\d|^\.\d/.test(t)){row.append(m('mn',t));continue;}
      if(/^[A-Za-z]+$/.test(t)){const n=m('mi',t);if(/^[A-Z][a-z]?$|^(?:[A-Z][a-z]?)+$|^(?:g|kg|mg|mL|mol|atm|cm|mm|log|pH|pOH|kJ)$/.test(t))n.setAttribute('mathvariant','normal');row.append(n);continue;}
      row.append(m(/[ρΔαβ]/.test(t)?'mi':'mo',t));
    }return row;
  }
  function scientific(tag,value,attrs={}){
    const n=el(tag,null,attrs),text=String(value);
    const re=/(?<![\w.])\d+(?:\.\d*)?\s*×\s*10(?:\^[−-]?\d+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)(?:\s*(?:mol\/L|g\/mol|g\/mL|mL|kg|mg|mol|atm|J|g|L|M))?|(?<![\w.])\d+(?:\.\d*)?\s*(?:kg|mg|mL|mol\/L|g\/mol|g\/mL|mol|atm|kJ|J|°C|K|u|g|L|M|%)(?![\w/])|(?<![\w.])\d+(?:\.\d+)?\s*(?:×|÷|−|\+)\s*\d+(?:\.\d+)?(?:\s*=\s*[−-]?\d+(?:\.\d+)?)?(?!\w)|(?<![\w.])\d+\.\d+(?![\w.])|(?<!\w)(?:[A-Z][a-z]?(?:[₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)?){1,6}[₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+(?:[A-Z][a-z]?(?:[₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)?)*(?!\w)|(?<!\w)\d+\^[−-]?\d+/gu;
    let at=0;for(const match of text.matchAll(re)){n.append(document.createTextNode(text.slice(at,match.index)));const math=m('math');math.append(mathRow(match[0]));n.append(math);at=match.index+match[0].length;}n.append(document.createTextNode(text.slice(at)));return n;
  }
  // Preserve the latest set when the progressive router revisits this page.
  const stores={assignment:app.createStore({chapter:1,questions:[],round:0}),exam:app.createStore({chapter:1,questions:[],round:0})};
  class Practice extends app.CourseElement {
    connectedCallback(){
      super.connectedCallback();this.exam=this.hasAttribute('exam');this.state=stores[this.exam?'exam':'assignment'];
      this.render(`<section aria-labelledby="generated-title" class="generated-practice"><h2 id="generated-title">${this.exam?'Generate a practice exam':'Generate a practice assignment'}</h2><p>Choose ${this.exam?'an exam':'a chapter'}. Each ${this.exam?'midterm has 40 questions and final has 64 questions':'assignment has 15 questions'}. Generate questions to open your browser’s print preview directly. The questions are never displayed on this course page. Print on paper or choose Save as PDF.</p><div class="practice-controls"><label for="practice-chapter">${this.exam?'Exam':'Chapter'}</label><select id="practice-chapter"></select></div><div class="practice-controls print-controls"><button type="button" data-new>Generate questions &amp; print</button><button type="button" data-reprint disabled>Reprint last set</button><button type="button" data-key disabled>Print matching answer key</button></div><p role="status" aria-live="polite" data-notice></p><p><small>Questions use original chapter-specific templates and calculated answers. Numeric parameters are randomized; conceptual and written-response questions are sampled from a finite course question bank. No exact prompt repeats within a set. These are study materials, not secure or official exams.</small></p></section>`);
      this.select=this.querySelector('select');this.notice=this.querySelector('[data-notice]');
      if(this.exam)this.select.append(el('option','Midterm — Chapters 1–8 (40 questions)',{value:1}),el('option','Cumulative final — Chapters 1–16 (64 questions)',{value:2}));else engine.titles.forEach((t,i)=>this.select.append(el('option',`${i+1}. ${t}`,{value:i+1})));
      this.select.value=this.state.get().chapter;
      const applyHash=()=>{const h=location.hash;const m=h.match(/^#week-(\d{2})$/);if(!this.exam&&m&&+m[1]>=1&&+m[1]<=16)this.select.value=+m[1];if(this.exam&&h==='#midterm')this.select.value=1;if(this.exam&&h==='#final')this.select.value=2;};
      applyHash();window.addEventListener('hashchange',applyHash);this.cleanups.push(()=>window.removeEventListener('hashchange',applyHash));
      this.querySelector('[data-new]').onclick=()=>{try{this.generate(Number(this.select.value));this.printSheet('questions');}catch(e){this.notice.textContent='Could not open print preview. Try again or reprint the last generated set.';console.error(e);}};
      this.querySelector('[data-reprint]').onclick=()=>this.printSheet('questions');this.querySelector('[data-key]').onclick=()=>this.printSheet('key');
      this.weekClick=e=>{const link=e.target.closest?.('[data-practice-chapter],[data-practice-exam]');if(!link||!this.contains(link)&&!this.closest('main')?.contains(link))return;const value=this.exam?link.dataset.practiceExam:link.dataset.practiceChapter;if(!value)return;e.preventDefault();this.select.value=value;this.querySelector('h2').scrollIntoView();this.select.focus({preventScroll:true});};
      document.addEventListener('click',this.weekClick);this.cleanups.push(()=>document.removeEventListener('click',this.weekClick));
      this.cleanups.push(()=>this.activePrint?.());this.watch(this.state,s=>this.draw(s));this.draw(this.state.get());
    }
    generate(chapter){
      const old=this.state.get();const create=()=>this.exam?Array.from({length:chapter===1?8:16},(_,i)=>engine.generate(i+1,Math.random,chapter===1?MIDTERM_PER_CHAPTER:FINAL_PER_CHAPTER).map(q=>({...q,chapter:i+1}))).flat():engine.generate(chapter,Math.random,ASSIGNMENT_COUNT);let questions=create();let tries=0;while(chapter===old.chapter&&JSON.stringify(questions)===JSON.stringify(old.questions)&&tries++<20)questions=create();
      this.state.set({chapter,questions,round:old.round+1});
    }
    setId(s){let hash=2166136261;for(const c of JSON.stringify(s.questions)){hash=Math.imul(hash^c.charCodeAt(0),16777619);}return (hash>>>0).toString(16).toUpperCase().padStart(8,'0');}
    draw(s){
      const ready=s.questions.length>0;this.querySelector('[data-reprint]').disabled=!ready;this.querySelector('[data-key]').disabled=!ready;
      this.notice.textContent=ready?`Last generated: ${this.setTitle(s)} · Set ${this.setId(s)} · ${s.questions.length} questions. Reprint it or print its matching answer key before generating another set.`:'No set generated yet.';
    }
    setTitle(s){return this.exam?(s.chapter===1?'Midterm — Chapters 1–8':'Cumulative final — Chapters 1–16'):`Chapter ${s.chapter} — ${engine.titles[s.chapter-1]}`;}
    printSheet(mode){
      const s=this.state.get(),key=mode==='key';
      if(!s.questions.length)return;
      this.activePrint?.();
      document.querySelector('.print-sheet')?.remove();
      const sheet=el('article',null,{class:'print-sheet',id:'print-sheet'});
      sheet.append(el('h1','General, Organic & Biological Chemistry'),el('h2',`${this.setTitle(s)} — ${key?'Answer key':this.exam?'Practice exam':'Assignment'}`));
      // Stable identifier from the actual questions, identical on both printouts.
      const id=this.setId(s);
      sheet.append(el('p',`Set ${id} · ${s.questions.length} questions`));
      if(!key){sheet.append(el('p','Name: ____________________________    Date: ______________'),el('p','Instructions: Show your work where appropriate. Circle one answer for multiple-choice questions. Write your response in the space provided. Use the units indicated and do not round intermediate steps.'));
      }else sheet.append(el('p','Keep this key separate from the blank question sheet. Each answer includes a brief explanation.'));
      const list=el('ol',null,{class:'print-questions'});
      s.questions.forEach((q,i)=>{const li=el('li',null);li.append(scientific('p',q.prompt));if(key){li.append(scientific('p',`Answer: ${q.type==='number'?Number(q.answer.toPrecision(12)):q.answer}${q.type==='number'?' '+q.unit:''}${q.explanation?'. '+q.explanation:''}`,{class:'print-answer'}));}else if(q.type==='choice'){const choices=el('ol',null,{class:'print-choices',type:'A'});q.choices.forEach(c=>choices.append(scientific('li',c)));li.append(choices);}else{li.append(el('p',q.type==='number'?`Answer: ____________________ ${q.unit==='number'?'':q.unit}`:'Response:'),el('div',null,{class:q.type==='open'?'print-work print-written':'print-work','aria-hidden':'true'}));}list.append(li);});
      sheet.append(list,el('p','AI-assisted educational material. Original practice questions based on the course’s cited OpenStax textbook concepts. See the course Resources page for attribution and licensing.',{class:'print-attribution'}));
      document.body.append(sheet);document.body.classList.add('printing-generated');
      const cleanup=()=>{window.removeEventListener('afterprint',cleanup);document.body.classList.remove('printing-generated');sheet.remove();this.activePrint=null;};this.activePrint=cleanup;window.addEventListener('afterprint',cleanup,{once:true});
      try{window.print();}catch(e){cleanup();throw e;}
    }
  }
  customElements.define('course-practice',Practice);
})();
