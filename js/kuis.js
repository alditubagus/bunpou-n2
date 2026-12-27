let quizQuestions = [], quizIndex = 0, quizCorrect = 0, quizLocked = false;
async function loadQuiz() { const r = await fetch('data/quiz.json'); if (!r.ok) throw new Error('Gagal memuat kuis'); const data = await r.json(); quizQuestions = data.questions; }
function startQuiz() { quizIndex = 0; quizCorrect = 0; quizLocked = false; document.getElementById('quizStart').hidden = true; document.getElementById('quizResult').hidden = true; document.getElementById('quizArea').hidden = false; renderQuestion(); }
function renderQuestion() {
  const q = quizQuestions[quizIndex]; quizLocked = false;
  document.getElementById('quizProgress').textContent = `Soal ${quizIndex+1} dari ${quizQuestions.length}`;
  document.getElementById('quizArea').innerHTML = `<span class="group-tag">${escapeHtml(q.group)}</span><div class="question-jp">${escapeHtml(q.question)}</div><div class="furigana">${escapeHtml(q.furigana)}</div><p class="question-translation">${escapeHtml(q.translation)}</p><div class="choices">${q.choices.map((c,i)=>`<button class="choice" data-choice="${i}"><b>${String.fromCharCode(65+i)}. ${escapeHtml(c.text)}</b><small>${escapeHtml(c.translation)}</small></button>`).join('')}</div><div id="feedback"></div><div class="quiz-actions"><button id="nextQuestion" class="primary-btn" hidden>${quizIndex === quizQuestions.length-1 ? 'Lihat hasil' : 'Soal berikutnya'}</button></div>`;
  document.querySelectorAll('.choice').forEach(b=>b.addEventListener('click',()=>answerQuestion(Number(b.dataset.choice))));
  document.getElementById('nextQuestion').addEventListener('click',()=>{ if(quizIndex < quizQuestions.length-1){quizIndex++;renderQuestion();}else showResult(); });
}
function answerQuestion(index) {
  if(quizLocked) return; quizLocked = true; const q=quizQuestions[quizIndex]; const correct=index===q.answer; if(correct) quizCorrect++;
  document.querySelectorAll('.choice').forEach((b,i)=>{b.disabled=true;if(i===q.answer)b.classList.add('correct');else if(i===index)b.classList.add('wrong');});
  document.getElementById('feedback').innerHTML=`<div class="feedback"><b>${correct?'Benar!':'Belum tepat.'} Jawaban: ${escapeHtml(q.choices[q.answer].text)}</b>${escapeHtml(q.explanation)}</div>`;
  document.getElementById('nextQuestion').hidden=false;
}
function showResult() { const score=Math.round(quizCorrect/quizQuestions.length*100); Store.saveScore(score); document.getElementById('quizArea').hidden=true; document.getElementById('quizResult').hidden=false; document.getElementById('quizProgress').textContent='Selesai'; document.getElementById('quizResult').innerHTML=`<div class="quiz-icon">✓</div><h3>Kuis selesai!</h3><p>Jawaban benar: <b>${quizCorrect} dari ${quizQuestions.length}</b></p><h2 style="font-size:42px;color:#172554;margin:8px 0">${score}%</h2><p>${score>=80?'Bagus! Terus pertahankan.':score>=60?'Lumayan, ulangi materi yang belum dikuasai.':'Jangan menyerah. Pelajari kembali materinya lalu coba lagi.'}</p><button id="retryQuiz" class="primary-btn">Ulangi kuis</button>`; document.getElementById('retryQuiz').addEventListener('click',startQuiz); document.getElementById('bestScore').textContent=`${Store.bestScore()}%`; }
