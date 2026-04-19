import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Upper-intermediate';
const TEST_UNIT = '2';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. How long ________ this toothache?'], options: ['do you have', 'have you been having', 'have you had'], correct: 2, explanation: 'For a state that started in the past and continues now, we use the present perfect: "have you had".' },
        { id: 'g2', text: ['2. My grandparents have a(n) ________ cottage in the country.'], options: ['old lovely little', 'lovely little old', 'little old lovely'], correct: 1, explanation: 'The natural adjective order here is opinion + size + age: "lovely little old".' },
        { id: 'g3', text: ['3. How many miles ________ per week?'], options: ['have you been running', 'you’re running', 'you’ve been running'], correct: 0, explanation: 'In a present perfect continuous question, we use auxiliary + subject + verb: "have you been running".' },
        { id: 'g4', text: ['4. I think the government needs to do more to help ________.'], options: ['poor', 'the poor', 'the poverty'], correct: 1, explanation: 'We use "the + adjective" to refer to a group of people: "the poor".' },
        { id: 'g5', text: ['5. ________ joined my English class this week.'], options: ['A Taiwanese', 'Taiwanese girl', 'A Taiwanese girl'], correct: 2, explanation: 'The sentence needs a complete noun phrase with article + adjective/nationality + noun.' },
        { id: 'g6', text: ['6. Oh no! There’s blood on that player’s shirt! He has ________ himself!'], options: ['cutted', 'cut', 'been cutting'], correct: 1, explanation: 'The past participle of "cut" is "cut".' },
        { id: 'g7', text: ['7. Harry’s got a ________ sports car.'], options: ['blue new fantastic', 'fantastic new blue', 'new blue fantastic'], correct: 1, explanation: 'The usual order is opinion + age + colour: "fantastic new blue".' },
        { id: 'g8', text: ['8. How long ________ in this hospital?'], options: ['do you work', 'you have been working', 'have you been working'], correct: 2, explanation: 'This needs present perfect continuous question order: "have you been working".' },
        { id: 'g9', text: ['9. How many times ________ to the coast this year?'], options: ['have you been', 'did you go', 'have you been going'], correct: 0, explanation: 'For number of visits in a period that includes the present, we use present perfect: "have you been".' },
        { id: 'g10', text: ['10. All ________ in my class were really friendly.'], options: ['the Mexicans', 'the Mexican', 'Mexicans'], correct: 0, explanation: 'Here we mean a specific group of people in the class, so "the Mexicans" is correct.' },
        { id: 'g11', text: ['11. We’ve lived in this area ________ I was six years old.'], options: ['for', 'since', 'from'], correct: 1, explanation: '"Since" is used with a starting point in time.' },
        { id: 'g12', text: ['12. ________ have a reputation for being hard-working people.'], options: ['A Pole', 'The Poles', 'Polish'], correct: 1, explanation: 'To refer to a nationality as a plural group, we use "The Poles".' },
        { id: 'g13', text: ['13. A You look exhausted!', 'B That’s because I ________ all day. I have food poisoning!'], options: ['vomit', '’ve vomit', '’ve been vomiting'], correct: 2, explanation: 'For an activity continuing up to now with a present result, we use the present perfect continuous.' },
        { id: 'g14', text: ['14. I think the ________ dress suits you best.'], options: ['green long cotton', 'long green cotton', 'cotton long green'], correct: 1, explanation: 'The natural adjective order is size/length + colour + material: "long green cotton".' },
        { id: 'g15', text: ['15. A Do you need some painkillers?', 'B No thanks. ________some.'], options: ['I’ve already taken', 'I’ve already been taking', 'I’ve been already taking'], correct: 0, explanation: 'For a completed action with present relevance, we use present perfect: "I’ve already taken some".' },
        { id: 'g16', text: ['16. ________ the cut yet?'], options: ['Have you been cleaning', 'Have you cleaned', 'Did you clean'], correct: 1, explanation: '"Yet" usually goes with the present perfect when asking if something has been completed.' },
        { id: 'g17', text: ['17. Could I have ________, please?'], options: ['the ones green', 'the green', 'the green ones'], correct: 2, explanation: 'We say "the green ones" when replacing a plural noun.' },
        { id: 'g18', text: ['18. Breaking my legs is the worst injury ________.'], options: ['I’ve ever had', 'I ever had', 'I’ve ever been having'], correct: 0, explanation: 'With superlatives and life experience, we use present perfect: "I’ve ever had".' },
        { id: 'g19', text: ['19. ________ are going to become an increasingly large section of society.'], options: ['Elderly', 'The old peoples', 'The elderly'], correct: 2, explanation: 'We use "the elderly" to refer to old people as a group.' },
        { id: 'g20', text: ['20. I’d love to learn more about ________ people – their culture seems so interesting.'], options: ['the Japanese', 'Japanese', 'the Japan’s'], correct: 0, explanation: 'To refer to Japanese people as a group, we use "the Japanese".' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a Tick (✓) A, B, or C to complete the sentences.\nb Tick (✓) A, B, or C to complete the sentences.\nc Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'v1', text: ['1. Alex gets seriously ill if she eats peanuts because she has an allergic ________ to them.'], options: ['attack', 'condition', 'reaction'], correct: 2, explanation: 'The correct collocation is "an allergic reaction".' },
        { id: 'v2', text: ['2. My youngest son keeps having to go to the toilet. He’s got ________.'], options: ['a rash', 'diarrhoea', 'a blister'], correct: 1, explanation: '"Diarrhoea" matches the symptom described.' },
        { id: 'v3', text: ['3. You should cover your mouth when you ________ to stop any illnesses spreading.'], options: ['sneeze', 'swallow', 'vomit'], correct: 0, explanation: 'We cover our mouth when we sneeze.' },
        { id: 'v4', text: ['4. Jack cut his foot badly on some broken glass and had to have five ________.'], options: ['injections', 'stitches', 'wounds'], correct: 1, explanation: 'A deep cut is closed with stitches.' },
        { id: 'v5', text: ['5. I suddenly ________ and then I fainted.'], options: ['felt dizzy', 'was unconscious', 'had a blister'], correct: 0, explanation: '"Felt dizzy" logically comes before fainting.' },
        { id: 'v6', text: ['6. I hate ________ but I need to have some before I go travelling in Asia.'], options: ['bandages', 'injections', 'syringes'], correct: 1, explanation: 'Before travelling, people often need injections.' },
        { id: 'v7', text: ['7. I’ve got a(n) ________. It really hurts when I speak.'], options: ['earache', 'headache', 'sore throat'], correct: 2, explanation: 'A sore throat hurts when you speak.' },
        { id: 'v8', text: ['8. A woman in the restaurant’s ________ on a fish bone! Can you help?'], options: ['swallowing', 'choking', 'vomiting'], correct: 1, explanation: 'If food blocks the throat, the person is choking.' },
        { id: 'v9', text: ['9. My head ________ if I spend too long staring at a computer screen.'], options: ['aches', 'vomits', 'bleeds'], correct: 0, explanation: 'A head aches; it does not vomit or bleed in this context.' },
        { id: 'v10', text: ['10. It was difficult to walk when I ________ my ankle, but luckily it got better quickly.'], options: ['bandaged', 'swollen', 'sprained'], correct: 2, explanation: 'You sprain an ankle.' },
        { id: 'v11', text: ['11. I was feeling so sick that I had to lie ________.'], options: ['up', 'down', 'over'], correct: 1, explanation: 'The phrasal expression is "lie down".' },
        { id: 'v12', text: ['12. I was very ill with flu and it took a couple of weeks to get ________ it.'], options: ['across', 'through', 'over'], correct: 2, explanation: 'The expression is "get over" an illness.' },
        { id: 'v13', text: ['13. The footballer was unconscious for a few minutes and then he slowly came ________.'], options: ['up', 'through', 'round'], correct: 2, explanation: '"Come round" means regain consciousness.' },
        { id: 'v14', text: ['14. I felt very odd and light-headed and then I passed ________.'], options: ['over', 'out', 'down'], correct: 1, explanation: '"Pass out" means faint.' },
        { id: 'v15', text: ['15. The seafood Emma ate wasn’t cooked properly so she threw ________ during the night.'], options: ['up', 'out', 'down'], correct: 0, explanation: '"Throw up" means vomit.' },
        { id: 'v16', text: ['16. These boots aren’t made of real ________. That’s why they’re so cheap.'], options: ['leather', 'velvet', 'cotton'], correct: 0, explanation: 'Boots are commonly made of leather.' },
        { id: 'v17', text: ['17. These jeans are falling down. They’re much too ________!'], options: ['loose', 'plain', 'smart'], correct: 0, explanation: 'If clothes fall down, they are too loose.' },
        { id: 'v18', text: ['18. Are you going to ________ for the dinner tonight?'], options: ['wear up', 'dress up', 'dress over'], correct: 1, explanation: '"Dress up" means wear smarter clothes for an occasion.' },
        { id: 'v19', text: ['19. You should definitely buy that red dress. It really ________ you!'], options: ['matches', 'goes with', 'suits'], correct: 2, explanation: 'If clothes look good on someone, they suit them.' },
        { id: 'v20', text: ['20. Rory’s so ________. He always dresses really well.'], options: ['old-fashioned', 'stylish', 'scruffy'], correct: 1, explanation: '"Stylish" means dressing in an attractive, fashionable way.' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which is the correctly stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['l<b>oo</b>se', 'fl<b>u</b>', 'c<b>u</b>t'], correct: 2, explanation: '"Loose" and "flu" have the long /uː/ sound. "Cut" has the short /ʌ/ sound.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['pre<b>ss</b>', 'injec<b>t</b>ion', 'pre<b>ss</b>ure'], correct: 0, explanation: 'The highlighted part in "injection" and "pressure" is pronounced /ʃ/. The highlighted part in "press" is pronounced /s/, so "press" is the different one.' },


        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['l<b>a</b>ce', 'l<b>ea</b>ther', 'su<b>e</b>de'], correct: 1, explanation: '"Lace" and "suede" have the /eɪ/ sound. "Leather" has the /e/ sound.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['in<b>j</b>ury', 'cou<b>gh</b>', 'aller<b>g</b>ic'], correct: 1, explanation: 'The highlighted letters in "injury" and "allergic" are both pronounced /dʒ/. In "cough", the highlighted "gh" is pronounced /f/, so "cough" is the different one.' },


        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['pin<b>ch</b>', 'heada<b>che</b>', 'cho<b>k</b>ing'], correct: 0, explanation: 'The highlighted part in "headache" and "choking" are pronounced /k/. The highlighted part in "pinch" is pronounced /tʃ/, so "pinch" is the different one.' },
        { id: 'p6', text: ['6. Which is the correctly stressed syllable?'], options: ['<b>OLD</b>-fashioned', 'old-<b>FASH</b>ioned', 'old-fash<b>IONED</b>'], correct: 0, explanation: '"Old-fashioned" is stressed on the first part: OLD-fashioned.' },
        { id: 'p7', text: ['7. Which is the correctly stressed syllable?'], options: ['un<b>CON</b>scious', '<b>UN</b>conscious', 'uncon<b>SCIOUS</b>'], correct: 1, explanation: '"Unconscious" is stressed on the second syllable from the written start: UN-conscious.' },
        { id: 'p8', text: ['8. Which is the correctly stressed syllable?'], options: ['<b>IN</b>juries', 'in<b>JU</b>ries', 'injur<b>IES</b>'], correct: 0, explanation: '"Injuries" is stressed on the first syllable: IN-juries.' },
        { id: 'p9', text: ['9. Which is the correctly stressed syllable?'], options: ['<b>CAR</b>digan', 'car<b>DI</b>gan', 'cardig<b>AN</b>'], correct: 0, explanation: '"Cardigan" is stressed on the first syllable: CAR-di-gan.' },
        { id: 'p10', text: ['10. Which is the correctly stressed syllable?'], options: ['e<b>MER</b>gency', '<b>E</b>mergency', 'emer<b>GEN</b>cy'], correct: 1, explanation: '"Emergency" is stressed on the second syllable: e-MER-gen-cy.' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}