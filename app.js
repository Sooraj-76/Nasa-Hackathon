/* app.js — story branching, quizzes, simple popups */

/* ========== Data: stories (200-300 words each) ========== */

/* All stories are ~200–260 words, each with 2 choices and 2 endings.
   These texts were written to match the PDFs you provided (Solar Whisperer,
   Aurora’s Secret Bridge, Space Garden) and two extra stories to make 5 total. */

const STORIES = {
  "solar-whisperer": {
    title: "The Solar Whisperer",
    img: "images/solar_flare.jpg",
    text: `Jay loved building things. In his small room, surrounded by wires and spare phone parts, he built a toy satellite that blinked at him with a single LED eye. One night, as he tested a patch of code, his little satellite picked up a whisper: a low, humming signal that seemed to come from the Sun itself. He read later that solar winds and coronal mass ejections (CMEs) send charged particles across space — and that sometimes instruments can detect the edges of those storms. Jay realized his device had caught something real: a CME was moving outward.

The town’s sky had been quiet, but Jay’s satellite recorded the frequencies and a faint shadow over the magnetometer data. His heart raced. He could push the satellite higher to try to receive more data — but the satellite was fragile. Or he could bring the device back down and study what he already had, safe and sound.`,
    choices: [
      { id: "A", text: "Boost the satellite higher to catch more signals." },
      { id: "B", text: "Bring it back before it breaks." }
    ],
    endings: {
      "A": `Jay decided to boost it. The motors strained; circuits flashed; and for a terrifying moment the LED flared white. Then a streak of light appeared in his recording — the signature of an aurora reaching down toward his own town. The next night, green ribbons lit the sky and scientists asked to see Jay's data. His risky choice helped capture a rare local aurora image and started his path to becoming a real young researcher.`,
      "B": `Jay carefully brought the satellite home. He had important data already, and by preventing a crash he learned a different lesson: experiments benefit when you protect what you make. Later, with safer designs and mentorship, he launched sturdier instruments and contributed to studies of solar storms — his patient choice led to a longer, careful journey in science.`
    }
  },

  "aurora-bridge": {
    title: "Aurora’s Secret Bridge",
    img: "images/aurora.jpg",
    text: `Lina loved the night. When green ribbons of light rolled across the sky, she would stop and watch them as if they were music. One evening, her tablet's science app explained: auroras happen when solar particles hit Earth's atmosphere, exciting gases and painting the sky. That night, Lina drifted into a dream and the ribbons bent down like a gentle bridge. A voice, not quite human, whispered: "I am a bridge between worlds." She felt two urges: step forward into a starry place or ask the bridge questions before crossing.

Inside the dream she knew the sky could teach her courage — but also that curiosity needs care. The aurora seemed patient, waiting for her to decide.`,
    choices: [
      { id: "A", text: "Cross the glowing bridge in her dream." },
      { id: "B", text: "Ask questions before stepping forward." }
    ],
    endings: {
      "A": `Lina stepped onto the luminescent path and the sky opened. She saw constellations rearrange into stories and returned to waking life with the bravery to apply for a school program in space science. The dream became her promise: that wonder can push you to explore.`,
      "B": `She asked the aurora to tell her its name and meaning. The lights pulsed like a smile and taught her that questions are the start of every discovery. She studied physics and atmospheric science, becoming someone who asked deeper questions about how Earth's atmosphere dances with the Sun.`
    }
  },

  "space-garden": {
    title: "The Space Garden",
    img: "images/greenhouse.jpg",
    text: `In Grandpa’s greenhouse, plants grew beneath soft bluish lights that mimicked the glow of orbiting labs. Grandpa told Riya that NASA studies how solar radiation affects plants in space stations — sometimes light helps growth, sometimes radiation harms it. One afternoon, a solar flare alert sounded and the greenhouse lights flickered. The plants' leaves seemed to shimmer. Riya could switch everything off to protect the plants, or she could leave them and observe what happened. Her choice would teach her about safety and discovery.

The greenhouse smelled of soil and promise; a small sign on a shelf read: "Do not rush discoveries — write them down." Riya weighed her worry for the plants against her hunger to learn.`,
    choices: [
      { id: "A", text: "Switch off everything to protect the plants." },
      { id: "B", text: "Observe what happens next." }
    ],
    endings: {
      "A": `Riya switched the lights and shields off, protecting the plants from a burst of radiation that passed unseen through the town. The plants stayed healthy; she learned that safety comes first and that caretaking is science too. Her notebooks filled with careful notes that later helped others design safer plant experiments for space.`,
      "B": `She observed the faint glow as the plants absorbed extra energy. To her surprise, a few blooms opened earlier than expected. Riya recorded the data and later discussed her observations with a university team. Her curiosity led to a discovery about plant resilience under short bursts of energy — but not before she learned to balance curiosity with safety.`
    }
  },

  "magnetosphere-guardians": {
    title: "Magnetosphere Guardians",
    img: "images/magnetosphere.jpg",
    text: `When the community magnetometer network began to show strange dips, a group of students called themselves the Magnetosphere Guardians. They were amateur scientists who watched the invisible shield that protects Earth. One afternoon, the readings spiked and the local radio showed intermittent static. The Guardians had two choices: alert the town and help shut down sensitive equipment, or work with scientists quietly to collect more precise data.

As they debated, the sky remained calm to the eye. Yet the readings told a story of solar particles pushing at Earth's magnetic shield. The Guardians learned that action and evidence sometimes compete, and both matter for the common good.`,
    choices: [
      { id: "A", text: "Alert the town and help protect local systems." },
      { id: "B", text: "Collaborate quietly with scientists to collect data." }
    ],
    endings: {
      "A": `They informed the town, helping operators secure transformers and advising pilots. The quick action prevented problems and the Guardians became local heroes — showing how citizen science protects infrastructure.`,
      "B": `They worked with a university team and produced high-quality datasets that revealed a pattern in storms. Their careful collaboration led to a published note and improved forecasting tools. Both results mattered: safety and science working together.`
    }
  },

  "cubesat-voyage": {
    title: "Voyage of the Little CubeSat",
    img: "images/cubesat.jpg",
    text: `A tiny CubeSat named "Kili" was launched to study space weather. The team watching over it noticed the satellite's temperature spike when a solar wind gust arrived. On the ground, Mara (the lead student) had two options: switch the payload to safe mode to preserve Kili's systems, or keep collecting data during the gust to capture important measurements. The CubeSat could save precious science if it survived, or it could fail if pushed too far.

Mara remembered learning about Earth's magnetosphere, auroras, and how satellites can be damaged. She trusted both her training and her team. The decision would shape Kili's mission and teach her how engineers balance risk and reward.`,
    choices: [
      { id: "A", text: "Put Kili into safe mode immediately." },
      { id: "B", text: "Keep it active to collect the storm data." }
    ],
    endings: {
      "A": `Kili survived the storm and kept working for months. The safe choice preserved years of scientific value. The team learned that protecting hardware sometimes produces more long-term science than risking everything for a single event.`,
      "B": `Kili recorded unique storm data that helped scientists understand one small type of particle behavior. The satellite took damage but the dataset was priceless. The team used the lessons to build sturdier designs and plan smarter missions next time.`
    }
  }
};

/* ========== Facts (from PDF / NASA-kid style) ========== */
const FACTS = [
  "The Sun rules space weather: solar flares and coronal mass ejections (CMEs) drive space weather.",
  "Auroras are Earth’s cosmic light show — charged solar particles colliding with Earth's atmosphere create colorful curtains.",
  "Satellites can be damaged by strong solar storms, disrupting GPS and communications.",
  "Geomagnetic storms can induce currents in power lines and sometimes cause blackouts.",
  "Solar flares can block or scramble high-frequency radio signals used by planes, ships, and rescuers.",
  "Astronauts face radiation risk during solar storms without Earth's magnetosphere protection.",
  "Space weather forecasting exists: scientists monitor the Sun to predict storms and protect technology.",
  "Polar flights are more affected during intense solar activity and may face communication blackouts.",
  "Cosmic rays and solar energetic particles constantly bombard Earth; intensity varies with solar activity.",
  "Some research suggests solar activity can subtly influence Earth’s climate, though it's debated.",
  "Modern technology makes humans more vulnerable to space weather than in the past.",
  "Earth’s magnetosphere acts like a giant invisible shield, deflecting many harmful particles.",
  "GPS signals can be disrupted by space weather, causing positioning errors.",
  "Some studies link extreme geomagnetic storms to small changes in human circadian rhythms or heart activity.",
  "Space weather has inspired culture, myths, art, and science fiction around auroras and solar storms."
];

/* ========== Quizzes ========== */

const QUIZ1 = [
  {
    q: "What primarily causes space weather that affects Earth?",
    options: ["Asteroid collisions", "Solar flares and coronal mass ejections", "Earth’s rotation", "Moon phases"],
    answer: 1
  },
  {
    q: "What natural phenomenon is caused by solar particles hitting Earth’s atmosphere?",
    options: ["Lightning", "Earthquakes", "Auroras", "Tornadoes"],
    answer: 2
  },
  {
    q: "Which of the following can be affected by space weather?",
    options: ["Satellites", "Power grids", "Radio communications", "All of the above"],
    answer: 3
  },
  {
    q: "What protects Earth from most harmful solar radiation?",
    options: ["Ozone layer", "Magnetosphere", "Clouds", "Oceans"],
    answer: 1
  },
  {
    q: "Why are astronauts at higher risk during solar storms?",
    options: ["Low oxygen levels", "Increased radiation exposure", "Lack of gravity", "High pressure"],
    answer: 1
  }
];

const QUIZ2 = {
  tf: [
    { q: "Space weather only affects outer space and has no impact on Earth.", answer: false },
    { q: "Auroras occur when charged solar particles collide with Earth’s atmosphere.", answer: true },
    { q: "Modern technology has made humans more vulnerable to space weather.", answer: true },
    { q: "Earth’s magnetosphere acts as a shield against harmful cosmic radiation.", answer: true },
    { q: "All solar storms are strong enough to cause power outages.", answer: false },
  ],
  short: [
    { q: "Name one type of solar event that can disrupt satellites.", sampleAnswer: "Solar flare or coronal mass ejection (CME)" },
    { q: "Why are polar flights more affected by space weather?", sampleAnswer: "Polar regions are more exposed to charged particles; communications and radiation risk are higher." }
  ]
};

/* ========== UI Logic ========== */

let selectedCharacter = null;

function selectCharacter(name){
  selectedCharacter = name;
  alert(`${name} selected! Stories will reflect small character touches.`);
}

/* Story open/close and handling choices */
function openStory(key){
  const s = STORIES[key];
  document.getElementById('story-panel').classList.remove('d-none');
  document.getElementById('story-title').innerText = s.title;
  document.getElementById('story-img').src = s.img;
  // show main text (small personalization)
  let mainText = s.text;
  if(selectedCharacter){
    mainText = mainText.replace(/\b(Jay|Lina|Riya|Mara|Kili)\b/g, selectedCharacter);
  }
  document.getElementById('story-text').innerText = mainText;
  // choices
  const choicesDiv = document.getElementById('choices');
  choicesDiv.innerHTML = '<h6>Choices:</h6>';
  s.choices.forEach(c=>{
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerText = `${c.id}: ${c.text}`;
    btn.onclick = ()=> showEnding(key, c.id);
    choicesDiv.appendChild(btn);
  });
  document.getElementById('ending').innerHTML = '';
  // scroll into view
  document.getElementById('story-panel').scrollIntoView({behavior:'smooth'});
}

function showEnding(key, choiceId){
  const s = STORIES[key];
  const endingDiv = document.getElementById('ending');
  endingDiv.innerHTML = `<h6>Ending (${choiceId})</h6><p>${s.endings[choiceId]}</p>`;
  // simple popup for reward
  setTimeout(()=> {
    popup(`You chose ${choiceId}. Nice! Try other choices to see alternate endings.`);
  }, 100);
}

function closeStory(){
  document.getElementById('story-panel').classList.add('d-none');
}

/* Simple popup (custom) */
function popup(msg){
  // use browser alert for simplicity (can be replaced with modal)
  alert(msg);
}

/* Insert facts into list */
function renderFacts(){
  const ul = document.getElementById('facts-list');
  FACTS.forEach((f,i)=>{
    const li = document.createElement('li');
    li.innerText = (i+1) + ". " + f;
    ul.appendChild(li);
  });
}

/* Render quizzes */
function renderQuiz1(){
  const container = document.getElementById('quiz1');
  QUIZ1.forEach((q, idx)=>{
    const div = document.createElement('div');
    div.className = 'mb-2';
    div.innerHTML = `<div><strong>Q${idx+1}:</strong> ${q.q}</div>`;
    q.options.forEach((opt, j)=>{
      const id = `q1_${idx}_${j}`;
      const radio = `<div class="form-check"><input class="form-check-input" type="radio" name="q1_${idx}" id="${id}" value="${j}"><label class="form-check-label" for="${id}">${opt}</label></div>`;
      div.innerHTML += radio;
    });
    container.appendChild(div);
  });
}

function renderQuiz2(){
  const container = document.getElementById('quiz2');
  // True/False
  QUIZ2.tf.forEach((q, idx)=>{
    const div = document.createElement('div');
    div.className = 'mb-2';
    div.innerHTML = `<div><strong>TF${idx+1}:</strong> ${q.q}</div>`;
    ['True','False'].forEach((t)=>{
      const id = `q2_tf_${idx}_${t}`;
      const radio = `<div class="form-check form-check-inline"><input class="form-check-input" type="radio" name="q2_tf_${idx}" id="${id}" value="${t}"><label class="form-check-label" for="${id}">${t}</label></div>`;
      div.innerHTML += radio;
    });
    container.appendChild(div);
  });
  // Short answers
  QUIZ2.short.forEach((q, idx)=>{
    const div = document.createElement('div');
    div.className = 'mb-2';
    div.innerHTML = `<div><strong>Short ${idx+1}:</strong> ${q.q}</div><input class="form-control" id="q2_short_${idx}" placeholder="Type short answer (1–20 words)">`;
    container.appendChild(div);
  });
}

/* Submit quiz scoring */
function submitQuiz(id){
  if(id === 'quiz1'){
    let score = 0;
    QUIZ1.forEach((q, i)=>{
      const radios = document.getElementsByName(`q1_${i}`);
      for(const r of radios){
        if(r.checked){
          if(parseInt(r.value) === q.answer) score++;
          break;
        }
      }
    });
    document.getElementById('quiz1-result').innerText = `Score: ${score} / ${QUIZ1.length}`;
    popup(`Quiz 1 completed: ${score}/${QUIZ1.length}`);
  } else if(id === 'quiz2'){
    let correct = 0;
    QUIZ2.tf.forEach((q, i)=>{
      const radios = document.getElementsByName(`q2_tf_${i}`);
      for(const r of radios){
        if(r.checked){
          const val = r.value === 'True';
          if(val === q.answer) correct++;
          break;
        }
      }
    });
    // short answers are not auto-scored; give user feedback
    let shortFeedback = [];
    QUIZ2.short.forEach((q, i)=>{
      const val = document.getElementById(`q2_short_${i}`).value.trim();
      if(val.length > 0) {
        shortFeedback.push(`Your answer: "${val}" — sample answer: "${q.sampleAnswer}"`);
      } else {
        shortFeedback.push(`Short answer ${i+1}: no answer given. Sample: "${q.sampleAnswer}"`);
      }
    });
    const resultDiv = document.getElementById('quiz2-result');
    resultDiv.innerHTML = `<div>True/False score: ${correct} / ${QUIZ2.tf.length}</div><div class="mt-2">${shortFeedback.join('<br>')}</div>`;
    popup(`Quiz 2 TF score: ${correct}/${QUIZ2.tf.length}`);
  }
}

/* Init */
window.addEventListener('DOMContentLoaded', ()=>{
  renderFacts();
  renderQuiz1();
  renderQuiz2();
});
