const questions = [
  { q: 'ถ้าหลงเข้าไปในเมืองแฟนตาซี เธอจะทำอะไรเป็นอย่างแรก?', a: [
    ['เดินชมเมืองและมองหารายละเอียดแปลก ๆ','DGD'], ['ตามหาความลับที่ซ่อนอยู่ในเมือง','DGA'], ['ทดลองเล่นของวิเศษที่ไม่เคยเห็น','AFX'], ['ออกสำรวจเส้นทางที่ไม่มีใครไป','IGD'], ['ชวนคนในเมืองมาปาร์ตี้ด้วยกัน','DEN'] ] },
  { q: 'ถ้าเลือกพลังวิเศษได้หนึ่งอย่าง เธอจะเลือกอะไร?', a: [
    ['มองเห็นความคิดของคนอื่นเป็นภาพ','DGD'], ['เนรมิตสิ่งต่าง ๆ จากจินตนาการได้','DGA'], ['เปลี่ยนรูปร่างหน้าตาของสิ่งของทุกชิ้นได้','AFX'], ['มีประตูวิเศษที่พาไปที่ไหนก็ได้','IGD'], ['หยุดเวลาได้ตามใจ','DEN'] ] },
  { q: 'เวลาอยู่กับเพื่อน เธอมักเป็นคนแบบไหน?', a: [
    ['คนที่สังเกตสีหน้าเพื่อนได้เก่ง','DGD'], ['คนที่มีไอเดียแปลกใหม่เสมอ','DGA'], ['คนที่ชอบทำอะไรไม่ซ้ำเดิม','AFX'], ['คนที่พร้อมไปผจญภัยทุกที่','IGD'], ['คนที่สร้างเสียงหัวเราะให้กลุ่ม','DEN'] ] },
  { q: 'ถ้าเจอปัญหาที่ไม่มีใครแก้ได้ เธอจะทำยังไง?', a: [
    ['ค่อย ๆ มองหาจุดที่คนอื่นพลาด','DGD'], ['ลองคิดวิธีที่ไม่เคยมีใครทำ','DGA'], ['ทดลองหลายวิธีจนกว่าจะสำเร็จ','AFX'], ['ออกไปหาคำตอบจากที่อื่น','IGD'], ['ชวนคนอื่นมาช่วยกันคิด','DEN'] ] },
  { q: 'วันหยุดในฝันของเธอเป็นแบบไหน?', a: [
    ['เดินเล่นในที่สวย ๆ แบบไม่รีบ','DGD'], ['อ่านเรื่องราวหรือดูหนังแฟนตาซี','DGA'], ['ลองทำอะไรใหม่ ๆ สักอย่าง','AFX'], ['ออกเดินทางไปยังที่ไม่เคยไป','IGD'], ['ใช้เวลากับเพื่อนแบบเต็มที่','DEN'] ] },
  { q: 'ถ้าต้องเลือกของหนึ่งชิ้นติดตัวไปต่างโลก จะเลือกอะไร?', a: [
    ['กระจกวิเศษที่มองทะลุสิ่งของและกำแพงได้','DGD'], ['กล่องใส่ของวิเศษสารพัดอย่าง','DGA'], ['ปากกาวิเศษที่เสกอะไรก็ได้จากสิ่งที่เขียน','AFX'], ['แผนที่ต่างโลกที่พาวาร์ปไปได้ทุกที่','IGD'], ['รองเท้าวิเศษที่ทำให้บินไปบนท้องฟ้าได้','DEN'] ] },
  { q: 'อะไรทำให้เธอรู้สึกภูมิใจที่สุด?', a: [
    ['ได้ทำอะไรออกมาสวยจนใคร ๆ ก็ต้องมอง','DGD'], ['ได้สร้างตัวละครหรือสิ่งของขึ้นมาด้วยตัวเอง','DGA'], ['ได้ลองอะไรใหม่ ๆ ที่ไม่เคยทำมาก่อน','AFX'], ['ได้ไปในที่ที่ไม่เคยไปและเจออะไรใหม่ ๆ','IGD'], ['ได้สร้างความสุขให้คนรอบข้าง','DEN'] ] },
  { q: 'ถ้าเมืองกำลังจะไร้สี เธอจะช่วยเมืองยังไง?', a: [
    ['ตามหาสีสวย ๆ ที่ยังเหลืออยู่','DGD'], ['คิดไอเดียใหม่ ๆ เพื่อฟื้นฟูเมือง','DGA'], ['ทดลองหาวิธีทำให้สีสันกลับมา','AFX'], ['ออกไปตามหาสีที่หายไปจากเมือง','IGD'], ['ชวนทุกคนมาช่วยกันทำให้เมืองกลับมาสดใส','DEN'] ] }
];

const results = {
  DGD: { title:'THE OBSERVER', faculty:'Digital Graphic Design', description:'คุณเป็นคนช่างสังเกต มองเห็นความงามและความหมายในรายละเอียดที่คนอื่นอาจมองข้าม ชอบสื่อสารความคิดผ่านภาพและองค์ประกอบที่ชัดเจน', personality:'ละเอียดอ่อน มีรสนิยม ชอบคิดก่อนลงมือ และให้ความสำคัญกับความเรียบร้อยของสิ่งที่ทำ', strength:'สายตาดี จับจุดสำคัญเก่ง จัดลำดับข้อมูลและถ่ายทอดเรื่องราวให้เข้าใจง่าย', careers:'Graphic Designer, Brand Designer, Visual Designer, Art Director', image:'assets/character-dgd.jpeg' },
  DGA: { title:'THE CREATOR', faculty:'Digital Arts', description:'คุณมีจินตนาการสูงและสนุกกับการสร้างสิ่งใหม่ ๆ ชอบทดลองไอเดียและเติมชีวิตให้สิ่งที่คิดอยู่ในหัว', personality:'ช่างฝัน เปิดรับความคิดใหม่ มีความเป็นตัวเอง และมักมองเห็นความเป็นไปได้หลายแบบ', strength:'คิดคอนเซปต์เก่ง สร้างตัวละครและโลกของเรื่องราวได้ มีความคิดสร้างสรรค์', careers:'Digital Artist, Character Designer, Concept Artist, Illustrator', image:'assets/character-dga.png' },
  AFX: { title:'THE INNOVATOR', faculty:'Computer Animation and Visual Effects', description:'คุณชอบเรียนรู้ผ่านการลงมือทำ สนใจการเคลื่อนไหวและการเปลี่ยนแปลงของสิ่งต่าง ๆ พร้อมทดลองจนกว่าจะได้ผลลัพธ์ที่ต้องการ', personality:'อยากรู้อยากเห็น กล้าลอง ชอบความท้าทาย และไม่ยึดติดกับวิธีเดิม', strength:'ทดลองและแก้ปัญหาเป็นขั้นตอน เข้าใจจังหวะและการเคลื่อนไหว พร้อมพัฒนาไอเดียให้เกิดขึ้นจริง', careers:'3D Animator, Motion Graphic Designer, VFX Artist, Video Editor', image:'assets/character-afx.png' },
  IGD: { title:'THE EXPLORER', faculty:'Interactive and Game Design', description:'คุณสนใจประสบการณ์ของผู้คน ชอบค้นหาวิธีทำให้สิ่งต่าง ๆ ใช้งานสนุก เข้าใจง่าย และมีส่วนร่วมได้', personality:'ช่างสงสัย ชอบสำรวจ คิดเป็นระบบ และมองปัญหาจากมุมของผู้ใช้งาน', strength:'วางลำดับประสบการณ์ได้ดี เข้าใจการโต้ตอบและการแก้ปัญหาอย่างเป็นระบบ', careers:'Game Designer, UX/UI Designer, Interactive Media Designer, Level Designer', image:'assets/character-igd.png' },
  DEN: { title:'THE CONNECTOR', faculty:'Digital Entertainment', description:'คุณมีพลังในการสื่อสารและชอบสร้างช่วงเวลาที่ทำให้ผู้คนรู้สึกร่วมกัน สนุกกับการเล่าเรื่องและการทำงานที่มีผู้คนเป็นส่วนหนึ่ง', personality:'เป็นมิตร กล้าแสดงออก มีพลัง ชอบทำงานร่วมกับคนอื่นและเข้าใจบรรยากาศรอบตัว', strength:'สื่อสารเก่ง เล่าเรื่องได้ดึงดูด ทำงานเป็นทีมและสร้างความบันเทิงให้ผู้ชม', careers:'Content Creator, Producer, Event Organizer, Entertainment Media Planner', image:'assets/character-den.png' },
  'AFX-DEN': { title:'THE STORY IN MOTION', faculty:'Computer Animation and Visual Effects + Digital Entertainment', description:'คุณชอบทำให้เรื่องราวมีชีวิตและส่งต่อความรู้สึกให้ผู้ชม สนุกกับการผสมภาพเคลื่อนไหวเข้ากับการเล่าเรื่อง', personality:'มีพลัง ชอบสื่อสาร กล้าทดลอง และสนใจว่าผู้ชมจะรู้สึกอย่างไรกับผลงาน', strength:'ผสานการเล่าเรื่องกับภาพเคลื่อนไหวได้ดี เข้าใจจังหวะและอารมณ์ของสื่อ', careers:'Motion Designer, Video Producer, Animator, Multimedia Producer', image:'assets/character-afx-den.png' },
  'AFX-IGD': { title:'THE WORLD BUILDER', faculty:'Computer Animation and Visual Effects + Interactive and Game Design', description:'คุณสนุกกับการสร้างโลกที่ผู้คนเข้าไปสัมผัสได้ ทั้งภาพ บรรยากาศ และการโต้ตอบภายในประสบการณ์นั้น', personality:'ช่างจินตนาการ ชอบทดลอง มีความคิดเป็นระบบ และสนใจรายละเอียดของโลกที่สร้างขึ้น', strength:'เข้าใจการเคลื่อนไหวและองค์ประกอบของประสบการณ์แบบโต้ตอบ', careers:'Game Artist, Technical Artist, 3D Environment Artist, Interactive Experience Designer', image:'assets/character-afx-igd.jpeg' },
  'DGA-AFX': { title:'THE VISUAL MAGICIAN', faculty:'Digital Arts + Computer Animation and Visual Effects', description:'คุณชอบเปลี่ยนจินตนาการให้กลายเป็นภาพที่มีชีวิต ตั้งแต่การออกแบบรูปร่างไปจนถึงการเคลื่อนไหว', personality:'สร้างสรรค์ ช่างสังเกต ชอบทดลอง และใส่ใจรายละเอียดของภาพ', strength:'ออกแบบภาพและตัวละคร พร้อมต่อยอดให้เกิดการเคลื่อนไหวและมิติ', careers:'Character Animator, 2D/3D Artist, Concept Artist, Visual Effects Artist', image:'assets/character-dga-afx.png' },
  'DGA-DEN': { title:'THE ENTERTAINING ARTIST', faculty:'Digital Arts + Digital Entertainment', description:'คุณมีไอเดียและชอบถ่ายทอดเรื่องราวให้น่าสนใจ ทำให้ผู้คนจดจำผ่านภาพ คาแรกเตอร์ และบรรยากาศ', personality:'มีจินตนาการ เป็นกันเอง ชอบเล่าเรื่อง และสนใจความรู้สึกของผู้ชม', strength:'สร้างคาแรกเตอร์และแนวคิดที่มีเอกลักษณ์ พร้อมสื่อสารให้เข้าถึงคนดู', careers:'Character Designer, Storyboard Artist, Creative Content Creator, Art Producer', image:'assets/character-dga-den.jpeg' },
  'DGA-IGD': { title:'THE IMAGINATION DESIGNER', faculty:'Digital Arts + Interactive and Game Design', description:'คุณชอบสร้างตัวละครและโลกที่มีเรื่องราว พร้อมคิดต่อว่าผู้คนจะเข้าไปมีส่วนร่วมกับสิ่งเหล่านั้นได้อย่างไร', personality:'จินตนาการดี ชอบวางแผน สนใจรายละเอียด และคิดถึงประสบการณ์ของคนอื่น', strength:'ผสานการออกแบบตัวละครกับการออกแบบโลกและประสบการณ์แบบโต้ตอบ', careers:'Game Artist, Character Designer, Game Concept Artist, UI Artist', image:'assets/character-dga-igd.png' },
  'DGD-AFX': { title:'THE MOTION DESIGNER', faculty:'Digital Graphic Design + Computer Animation and Visual Effects', description:'คุณมองเห็นความสัมพันธ์ระหว่างภาพและการเคลื่อนไหว ชอบทำให้การสื่อสารดูน่าสนใจและมีจังหวะ', personality:'ละเอียด ช่างสังเกต แต่ก็ชอบทดลองวิธีนำเสนอใหม่ ๆ', strength:'เข้าใจองค์ประกอบภาพและสามารถต่อยอดเป็นสื่อเคลื่อนไหวได้', careers:'Motion Graphic Designer, Visual Designer, Animator, Video Editor', image:'assets/character-dgd-afx.png' },
  'DGD-DEN': { title:'THE VISUAL STORYTELLER', faculty:'Digital Graphic Design + Digital Entertainment', description:'คุณชอบเล่าเรื่องให้คนเข้าใจและรู้สึกตาม ผ่านภาพที่ชัดเจนและการนำเสนอที่มีเสน่ห์', personality:'สื่อสารเก่ง เข้าใจคน ช่างสังเกต และใส่ใจวิธีนำเสนอ', strength:'เล่าเรื่องผ่านภาพได้ดี จัดองค์ประกอบและสร้างเนื้อหาที่เข้าถึงผู้ชม', careers:'Visual Storyteller, Content Designer, Creative Designer, Art Director', image:'assets/character-dgd-den.png' },
  'DGD-DGA': { title:'THE CREATIVE VISIONARY', faculty:'Digital Graphic Design + Digital Arts', description:'คุณชอบคิดภาพรวมและสร้างสรรค์สิ่งที่มีเอกลักษณ์ ทั้งความสวยงามและจินตนาการเป็นส่วนสำคัญของงาน', personality:'มีรสนิยม ช่างคิด มีจินตนาการ และชอบทดลองรูปแบบการสื่อสาร', strength:'ผสานการจัดองค์ประกอบกับการสร้างแนวคิดและภาพประกอบได้ดี', careers:'Illustrator, Visual Designer, Concept Artist, Brand Designer', image:'assets/character-dgd-dga.png' },
  'DGD-IGD': { title:'THE EXPERIENCE DESIGNER', faculty:'Digital Graphic Design + Interactive and Game Design', description:'คุณให้ความสำคัญทั้งรูปลักษณ์และวิธีที่ผู้คนใช้งาน ชอบทำให้สิ่งต่าง ๆ ดูดีและเข้าใจง่ายในเวลาเดียวกัน', personality:'เป็นระบบ ช่างสังเกต ใส่ใจผู้ใช้ และชอบแก้ปัญหา', strength:'เชื่อมงานภาพเข้ากับการใช้งานและประสบการณ์ของผู้คน', careers:'UI Designer, UX/UI Designer, Game UI Artist, Digital Product Designer', image:'assets/character-dgd-igd.png' },
  'IGD-DEN': { title:'THE PLAYFUL COMMUNICATOR', faculty:'Interactive and Game Design + Digital Entertainment', description:'คุณชอบสร้างประสบการณ์ที่ทำให้ผู้คนมีส่วนร่วมและสนุกไปกับเรื่องราว ไม่ว่าจะผ่านเกมหรือสื่อบันเทิง', personality:'เป็นมิตร ชอบเข้าสังคม ช่างคิด และสนใจปฏิกิริยาของผู้คน', strength:'ผสานการออกแบบปฏิสัมพันธ์กับการเล่าเรื่องและความบันเทิง', careers:'Game Designer, Interactive Media Designer, Experience Designer, Creative Producer', image:'assets/character-igd-den.png' }
};

const screens = [...document.querySelectorAll('.screen')];
const answers = Array(questions.length).fill(null);
let current = 0;
function showScreen(id) { screens.forEach(s => s.classList.toggle('active', s.id === id)); window.scrollTo({top:0,behavior:'smooth'}); }
function renderQuestion() {
  const item = questions[current];
  document.getElementById('currentNumber').textContent = String(current + 1).padStart(2,'0');
  document.getElementById('questionNumber').textContent = current + 1;
  document.getElementById('questionText').textContent = item.q;
  document.getElementById('questionIllustration').src = `assets/questions/q${current + 1}.png`;
  document.getElementById('questionIllustration').alt = `ภาพประกอบคำถามที่ ${current + 1}`;
  document.getElementById('progressFill').style.width = `${((current + 1) / questions.length) * 100}%`;
  document.getElementById('backBtn').disabled = current === 0;
  const list = document.getElementById('answerList'); list.innerHTML = '';
  item.a.forEach(([label, code]) => {
    const button = document.createElement('button');
    button.className = 'answer-option' + (answers[current] === code ? ' selected' : '');
    button.textContent = label;
    button.addEventListener('click', () => {
      answers[current] = code;
      if (current < questions.length - 1) {
        current++;
        renderQuestion();
      } else {
        showScreen('midStoryScreen');
      }
    });
    list.appendChild(button);
  });
}
function showResult() {
  const counts = {DGD:0,DGA:0,AFX:0,IGD:0,DEN:0};
  answers.forEach(code => counts[code]++);
  const ranked = Object.entries(counts).sort((a,b) => b[1]-a[1]);
  const [first, firstScore] = ranked[0];
  const [second, secondScore] = ranked[1];
  const pair = firstScore - secondScore <= 1 ? [first,second].sort().join('-') : null;
  const code = pair && results[pair] ? pair : first;
  const result = results[code];
  document.getElementById('resultTitle').textContent = result.title;
  document.getElementById('resultCode').textContent = code;
  document.getElementById('resultDescription').textContent = result.description;
  document.getElementById('resultPersonality').textContent = result.personality;
  document.getElementById('resultStrength').textContent = result.strength;
  document.getElementById('resultCareers').textContent = result.careers;
  document.getElementById('resultCharacter').src = result.image;
  document.getElementById('resultCharacter').alt = `ตัวละคร ${code}`;
  document.getElementById('resultScreen').style.backgroundImage = "url('assets/result-bg.jpeg')";
  document.getElementById('resultCode').insertAdjacentText('afterend', '');
  const faculty = document.getElementById('resultFaculty');
  if (faculty) faculty.textContent = result.faculty;
  else {
    const node = document.createElement('p'); node.id='resultFaculty'; node.className='result-faculty';
    node.textContent=result.faculty; document.getElementById('resultCode').after(node);
  }
  showScreen('resultScreen');
}
function restart() { answers.fill(null); current = 0; renderQuestion(); showScreen('homeScreen'); }
document.getElementById('startBtn').addEventListener('click', () => showScreen('storyScreen'));
document.getElementById('storyNext').addEventListener('click', () => showScreen('beforeQ1Screen'));

document.getElementById('beforeQ1Next').addEventListener('click', () => { current = 0; renderQuestion(); showScreen('quizScreen'); });
document.getElementById('midStoryNext').addEventListener('click', showResult);
document.getElementById('backBtn').addEventListener('click', () => { if (current > 0) { current--; renderQuestion(); } });
document.getElementById('retryBtn').addEventListener('click', restart);
document.getElementById('homeBtn').addEventListener('click', restart);
document.getElementById('brandHome').addEventListener('click', e => { e.preventDefault(); restart(); });
