
    const correctAnswers = {
        q1: 'B', q2: 'C', q3: 'B', q4: 'A', q5: 'C',
        q6: 'B', q7: 'C', q8: 'A', q9: 'B', q10: 'A'
    };

    const form = document.getElementById('quizForm');
    const progressBar = document.getElementById('progressBar');
    const resultDiv = document.getElementById('result');
    const resetBtn = document.getElementById('resetBtn');

    form.addEventListener('change', () => {
        let answeredQuestions = 0;
        for (let i = 1; i <= 10; i++) {
            const hasValue = form.querySelector(`input[name="q${i}"]:checked`);
            if (hasValue) answeredQuestions++;
        }

        const percent = (answeredQuestions / 10) * 100;
        progressBar.style.width = percent + '%';
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault(); 
        
        let score = 0;
        let allAnswered = true;

        for (let i = 1; i <= 10; i++) {
            const checkedRadio = form.querySelector(`input[name="q${i}"]:checked`);
            const questionBlock = form.querySelector(`[data-q="${i}"]`);
            const correctHint = questionBlock.querySelector('.correct-hint');
            const wrongHint = questionBlock.querySelector('.wrong-hint');

            if (!checkedRadio) {
                allAnswered = false;
                alert(`Вы не ответили на вопрос №${i}`);
                return; 
            }

            if (checkedRadio.value === correctAnswers[`q${i}`]) {
                score++;
                correctHint.style.display = 'block';
                wrongHint.style.display = 'none';
            } else {
                correctHint.style.display = 'none';
                wrongHint.style.display = 'block';
            }
        }

        resultDiv.style.display = 'block';
        if(score >= 8) {
            resultDiv.style.backgroundColor = '#d4edda';
            resultDiv.style.color = '#155724';
            resultDiv.innerHTML = `Отличный результат! Вы ответили правильно на ${score} из 10 вопросов.`;
        } else {
            resultDiv.style.backgroundColor = '#f8d7da';
            resultDiv.style.color = '#721c24';
            resultDiv.innerHTML = `Попробуйте еще раз. Вы ответили правильно на ${score} из 10 вопросов.`;
        }
    });

    resetBtn.addEventListener('click', () => {
        form.reset(); 
        progressBar.style.width = '0%'; 
        resultDiv.style.display = 'none'; 
        
        document.querySelectorAll('.correct-hint, .wrong-hint').forEach(hint => {
            hint.style.display = 'none';
        });
    });
