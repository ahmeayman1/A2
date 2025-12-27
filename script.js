const questions = [

/* ===== MCQ ===== */
{type:"mcq", q:"What is the leading cause of gastroenteritis in infants younger than 24 months old?", options:[
"Shigella","Rotavirus","Salmonella","Norovirus"
], a:1},

{type:"tf", q:"Gastroenteritis is the second leading cause of death worldwide in the pediatric population.", a:true},

{type:"mcq", q:"Which of the following is considered a 'severe' sign of dehydration?", options:[
"Increased thirst","Postural dizziness","Anuria (no urine output)","Tacky buccal mucosa"
], a:2},

{type:"mcq", q:"The 'step-ladder' fever pattern is characteristic of which disease?", options:[
"Acute Gastroenteritis","Type 1 Diabetes","Typhoid Fever","Rotavirus infection"
], a:2},

{type:"mcq", q:"In Type 1 Diabetes, what is the primary mechanism of the disease?", options:[
"Insulin resistance","Autoimmune destruction of pancreatic beta cells","Excess glucagon","Bacterial infection"
], a:1},

{type:"mcq", q:"Which organism is the criterion standard for diagnosis in enteric fever?", options:[
"Shigella","Salmonella typhi","E. coli","Vibrio cholerae"
], a:1},

{type:"tf", q:"Formula-fed infants should have milk diluted when reintroduced after gastroenteritis.", a:false},

{type:"mcq", q:"A patient with Kussmaul breathing and ketone odor is likely experiencing:", options:[
"Severe dehydration","Diabetic Ketoacidosis","Typhoid complications","Lactose intolerance"
], a:1},

{type:"mcq", q:"Recommended treatment for bacterial gastroenteritis to treat the cause:", options:[
"Probiotics","Antidiarrheals","Antibiotics","ORS"
], a:2},

{type:"tf", q:"Humans are the only host for Salmonella typhi.", a:true},

{type:"mcq", q:"Which sign indicates moderate dehydration?", options:[
"Capillary refill <2 sec","Capillary refill 2–3 sec","Delayed refill >3 sec","Immediate skin retract"
], a:1},

{type:"mcq", q:"Rose spots in typhoid fever are found on the:", options:[
"Limbs","Trunk","Palms","Scalp"
], a:1},

{type:"tf", q:"Type 1 Diabetes is more common in girls than boys.", a:false},

{type:"mcq", q:"Primary purpose of ORS is to:", options:[
"Stop vomiting","Replace fluids","Kill virus","Provide calories"
], a:1},

{type:"mcq", q:"Which sign differentiates severe from moderate dehydration in infants?", options:[
"Sunken fontanelle","Markedly sunken fontanelle","Dry mouth","Tachycardia"
], a:1},

{type:"tf", q:"Antibiotics are the mainstay of treatment for typhoid fever.", a:true},

{type:"mcq", q:"Which is NOT a complication of Type 1 Diabetes?", options:[
"Retinopathy","Renal failure","Hemolytic Uremic Syndrome","Gastroparesis"
], a:2},

{type:"mcq", q:"Peak presentation of Type 1 Diabetes occurs at:", options:[
"Birth & age 2","Ages 5–7 & puberty","Puberty & age 30","Ages 10–12"
], a:1},

{type:"mcq", q:"Hyponatremic dehydration is sodium less than:", options:[
"145","135","154","130"
], a:1},

{type:"tf", q:"Early refeeding increases duration of diarrhea.", a:false},

{type:"mcq", q:"Which is a chronic complication of diabetes?", options:[
"Pea soup diarrhea","Cataracts","Skin tenting","Splenomegaly"
], a:1},

{type:"mcq", q:"Purpose of tepid sponge bath in typhoid is to:", options:[
"Treat infection","Reduce fever","Hydrate skin","Relieve pain"
], a:1},

{type:"mcq", q:"Pea soup diarrhea is caused by:", options:[
"Rotavirus","Salmonella typhi","Giardia","Entamoeba"
], a:1},

{type:"tf", q:"IV fluids are first choice for mild dehydration.", a:false},

{type:"mcq", q:"Widal test is used for diagnosis of:", options:[
"Diabetes","Typhoid Fever","Rotavirus","Lactose intolerance"
], a:1},

{type:"mcq", q:"A 10-month-old with no wet diapers for 8 hours indicates:", options:[
"Normal hydration","Dehydration","Diabetes onset","Viral infection"
], a:1},

{type:"tf", q:"Isonatremic dehydration involves equal loss of water and electrolytes.", a:true},

{type:"mcq", q:"Which is a nursing role in Type 1 Diabetes?", options:[
"Oral antibiotics","Emotional support","Prescribing insulin","Isolation"
], a:1},

{type:"mcq", q:"What happens to systolic BP in severe dehydration?", options:[
"Normal","Increases","Becomes low","Fluctuates"
], a:2},

{type:"tf", q:"Probiotics promote beneficial gut bacteria.", a:true},

{type:"mcq", q:"Typhoid complications peak during which week?", options:[
"First","Second","Third","Fourth"
], a:2},

{type:"mcq", q:"Hypernatremic dehydration involves loss of:", options:[
"Electrolytes","Water","Glucose","Protein"
], a:1},

{type:"tf", q:"Type 1 Diabetes can be diagnosed at nearly any age.", a:true},

{type:"mcq", q:"Which food should be avoided during refeeding?", options:[
"Complex carbs","High fat & sugars","Lean meat","Yogurt"
], a:1},

{type:"mcq", q:"Weak pulse & cap refill 2–3 sec indicates:", options:[
"Mild","Moderate","Severe","Normal"
], a:1},

{type:"tf", q:"Typhoid transmission is common with poor sanitation.", a:true},

{type:"mcq", q:"Primary insulin delivery method for Type 1 Diabetes:", options:[
"Oral tablets","MDI or pump","Weekly IM","IV only"
], a:1},

{type:"mcq", q:"Salmon-colored spots in typhoid are called:", options:[
"Petechiae","Rose spots","Blisters","Hives"
], a:1},

{type:"tf", q:"More Type 1 Diabetes cases are diagnosed in summer.", a:false},

{type:"mcq", q:"Why is early rehydration critical in gastroenteritis?", options:[
"Stop fever","Prevent acidosis & death","Feed calories","Kill bacteria"
], a:1},

{type:"mcq", q:"Which complication is iatrogenic?", options:[
"Cataracts","Electrolyte disturbance","Rose spots","Kussmaul breathing"
], a:1},

{type:"tf", q:"Enteropathogenic E. coli is a bacterial cause of gastroenteritis.", a:true},

{type:"mcq", q:"100% specific diagnostic test for typhoid is:", options:[
"Widal","Culture isolation","Rose spots","X-ray"
], a:1},

{type:"mcq", q:"Listless child with postural dizziness indicates:", options:[
"Mild","Moderate","Severe","Hypoglycemia"
], a:1},

{type:"tf", q:"Type 1 Diabetes incidence has decreased recently.", a:false},

{type:"mcq", q:"Optimal antibiotic for typhoid:", options:[
"Penicillin","Ceftriaxone","Tetracycline","Amoxicillin"
], a:1},

{type:"mcq", q:"Lactose intolerance may follow:", options:[
"Diabetes","Gastroenteritis","Hypertension","Rose spots"
], a:1},

{type:"tf", q:"In typhoid, fever drops to normal every morning.", a:false},

{type:"mcq", q:"Dietary consult is essential for management of:", options:[
"Viral GE","Type 1 Diabetes","Typhoid only","Mild dehydration"
], a:1},

{type:"mcq", q:"Primary cause of death in gastroenteritis is:", options:[
"Sepsis","Severe dehydration","High fever","Rose spots"
], a:1},

];
/* SHUFFLE */
questions.sort(()=>Math.random()-0.5);

let index=0;
let answers=Array(questions.length).fill(null);

/* ELEMENTS */
const qText=document.getElementById("questionText");
const optionsDiv=document.getElementById("options");
const counter=document.getElementById("counter");
const progress=document.getElementById("progressBar");
const nextBtn=document.getElementById("nextBtn");
const retryBtn=document.getElementById("retryBtn");
const qList=document.getElementById("questionsList");

/* MENU */
function toggleMenu(){
  const m=document.getElementById("sideMenu");
  const o=document.getElementById("overlay");
  if(m.style.right==="0px"){m.style.right="-250px";o.style.display="none";}
  else{m.style.right="0";o.style.display="block";}
}

/* DARK MODE */
function toggleDark(){
  document.body.classList.toggle("dark");
}

/* QUIZ */
function startQuiz(){
  index=0;
  answers.fill(null);
  document.getElementById("home").style.display="none";
  document.getElementById("quiz").style.display="block";
  loadQuestion();
}

function loadQuestion(){
  optionsDiv.innerHTML="";
  nextBtn.style.display="none";

  const q=questions[index];
  qText.innerText=q.q;
  counter.innerText=`Question ${index+1} / ${questions.length}`;
  progress.style.width=((index+1)/questions.length*100)+"%";

  if(q.type==="tf"){
    createOption("True",true);
    createOption("False",false);
  }else{
    q.options.forEach((o,i)=>createOption(o,i));
  }
}

function createOption(text,val){
  const b=document.createElement("button");
  b.innerText=text;
  b.onclick=()=>select(val,b);
  optionsDiv.appendChild(b);
}

function select(val,btn){
  if(answers[index]!==null)return;
  answers[index]=val;

  const q=questions[index];
  [...optionsDiv.children].forEach((b,i)=>{
    const correct=q.type==="tf"?((i===0)===q.a):(i===q.a);
    if(correct)b.style.background="#27ae60";
    else if(b===btn)b.style.background="#e74c3c";
    b.disabled=true;
  });
  nextBtn.style.display="inline-block";
}

function nextQuestion(){
  if(index<questions.length-1){
    index++;
    loadQuestion();
  }else finishQuiz();
}

function finishQuiz(){
  let score = 0;
  questions.forEach((q,i)=>{
    if(answers[i] === q.a) score++;
  });

  let percent = Math.round((score / questions.length) * 100);

  document.getElementById("resultScore").innerText =
    `Score: ${score} / ${questions.length}`;

  document.getElementById("resultPercent").innerText =
    `Percentage: ${percent}%`;

  let message = "";

if(percent >= 85){
  message = " اول دفعه يعععمممم  "  ;
}
else if(percent >= 70){
  message = " شد شويه يعم";
}
else{
  message = " انت اخرك تخش كليه البهايممممم  ";
}

document.getElementById("resultTitle").innerText = message;

  // إظهار شاشة النتيجة
  document.getElementById("result").classList.add("show");

  // كونفيتي لو أكتر من 70%
  if(percent >= 70){
    fireConfetti();
  }
}
function retryQuiz(){
  location.reload();
}

function toggleQuestions(){
  qList.innerHTML="";
  qList.style.display=qList.style.display==="block"?"none":"block";

  answers.forEach((a,i)=>{
    const d=document.createElement("div");
    d.className="q-item "+(a===null?"unanswered":a===questions[i].a?"correct":"wrong");
    d.innerText=i+1;
    d.onclick=()=>{index=i;loadQuestion();qList.style.display="none";}
    qList.appendChild(d);
  });
}
function fireConfetti(){
  confetti({
    particleCount: 120,
    spread: 70,
    origin: { y: 0.6 }
  });
}
function confettiEffect(){
  for(let i=0;i<150;i++){
    const c=document.createElement("div");
    c.style.position="fixed";
    c.style.top="-10px";
    c.style.left=Math.random()*100+"vw";
    c.style.width="8px";
    c.style.height="8px";
    c.style.background=`hsl(${Math.random()*360},100%,50%)`;
    c.style.opacity="0.8";
    c.style.borderRadius="50%";
    c.style.animation=`fall ${2+Math.random()*3}s linear`;
    document.body.appendChild(c);
    setTimeout(()=>c.remove(),5000);
  }
}
function reviewFromResult(){
  const result = document.getElementById("result");

  // اقفل شاشة النتيجة
  result.classList.remove("show");

  // رجّع الكويز
  document.getElementById("quiz").style.display = "block";

  // افتح قائمة الأسئلة
  toggleQuestions();
}