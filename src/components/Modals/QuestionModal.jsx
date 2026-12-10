import React, { useState, useEffect } from 'react';

export default function QuestionModal({
  isOpen,
  onClose,
  editingQuestion,
  defaultTopic = null,
  existingTopics = [],
  onSaveQuestion,
  onShowToast
}) {
  const [category, setCategory] = useState('informatika');
  const [subcategory, setSubcategory] = useState('');
  const [type, setType] = useState('quiz');
  const [difficulty, setDifficulty] = useState('oson');
  const [question, setQuestion] = useState('');

  // Quiz fields
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctIndex, setCorrectIndex] = useState(0);
  const [explanation, setExplanation] = useState('');

  // Riddle fields
  const [hint, setHint] = useState('');
  const [answer, setAnswer] = useState('');

  useEffect(() => {
    if (editingQuestion) {
      setCategory(editingQuestion.category || 'informatika');
      setSubcategory(editingQuestion.subcategory || '');
      setType(editingQuestion.type || 'quiz');
      setDifficulty(editingQuestion.difficulty || 'oson');
      setQuestion(editingQuestion.question || '');

      if (editingQuestion.type === 'quiz') {
        const opts = editingQuestion.options || ['', '', '', ''];
        setOptions([opts[0] || '', opts[1] || '', opts[2] || '', opts[3] || '']);
        setCorrectIndex(editingQuestion.correctIndex || 0);
        setExplanation(editingQuestion.explanation || '');
      } else {
        setHint(editingQuestion.hint || '');
        setAnswer(editingQuestion.answer || '');
      }
    } else {
      setCategory(defaultTopic?.category || 'informatika');
      setSubcategory(defaultTopic?.topic || '');
      setType('quiz');
      setDifficulty('oson');
      setQuestion('');
      setOptions(['', '', '', '']);
      setCorrectIndex(0);
      setExplanation('');
      setHint('');
      setAnswer('');
    }
  }, [editingQuestion, defaultTopic, isOpen]);

  if (!isOpen) return null;

  const saveAndProceed = (keepOpen = false) => {
    if (!question.trim()) {
      onShowToast("❌ Savol matnini kiriting!");
      return;
    }

    if (type === 'quiz') {
      if (options.some(opt => !opt.trim())) {
        onShowToast("❌ Barcha 4 ta variantni to'ldiring!");
        return;
      }

      const qObj = {
        id: editingQuestion ? editingQuestion.id : Date.now(),
        category,
        subcategory: subcategory.trim() || (category === 'informatika' ? 'Umumiy IT' : 'Mantiq'),
        difficulty,
        type: 'quiz',
        question: question.trim(),
        options: options.map(o => o.trim()),
        correctIndex: parseInt(correctIndex, 10),
        explanation: explanation.trim() || "To'g'ri javob ushbu variant hisoblanadi."
      };
      onSaveQuestion(qObj);
    } else {
      if (!answer.trim()) {
        onShowToast("❌ Jumboqning to'liq yechimini kiriting!");
        return;
      }

      const qObj = {
        id: editingQuestion ? editingQuestion.id : Date.now(),
        category,
        subcategory: subcategory.trim() || 'Mantiqiy jumboq',
        difficulty,
        type: 'riddle',
        question: question.trim(),
        hint: hint.trim(),
        answer: answer.trim()
      };
      onSaveQuestion(qObj);
    }

    if (keepOpen && !editingQuestion) {
      // Keep category & subcategory so admin can add more questions to the same topic
      setQuestion('');
      setOptions(['', '', '', '']);
      setCorrectIndex(0);
      setExplanation('');
      setHint('');
      setAnswer('');
    } else {
      onClose();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveAndProceed(false);
  };

  const handleOptionChange = (idx, val) => {
    const updated = [...options];
    updated[idx] = val;
    setOptions(updated);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="modal-header">
          <h3 style={{ fontSize: '1.3rem' }}>
            {editingQuestion ? 'Savolni tahrirlash' : "Yangi savol qo'shish"}
          </h3>
          <button className="btn-icon" onClick={onClose} style={{ width: '32px', height: '32px' }}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Kategoriya</label>
              <select
                className="form-control"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="informatika">💻 IT &amp; Dasturlash</option>
                <option value="mantiq">🧠 Mantiqiy savollar</option>
              </select>
            </div>
            <div className="form-group">
              <label>Mavzu / Dars nomi (Guruh)</label>
              <input
                type="text"
                list="existing-topics-list"
                className="form-control"
                placeholder="Masalan: Algoritmlar"
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
              />
              <datalist id="existing-topics-list">
                {existingTopics.map((t, i) => (
                  <option key={i} value={t} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Savol turi</label>
              <select
                className="form-control"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="quiz">🎯 Test (4 ta variantli)</option>
                <option value="riddle">🧩 Jumboq (Javobni ochib ko'rish)</option>
              </select>
            </div>
            <div className="form-group">
              <label>Qiyinlik darajasi</label>
              <select
                className="form-control"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                <option value="oson">🟢 Oson (10 ball)</option>
                <option value="orta">🟡 O'rta (20 ball)</option>
                <option value="qiyin">🔴 Qiyin (30 ball)</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Savol matni *</label>
            <textarea
              className="form-control"
              rows={3}
              placeholder="Savolni batafsil yozing..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              required
            />
          </div>

          {/* QUIZ FIELDS */}
          {type === 'quiz' && (
            <div>
              <div className="form-row">
                <div className="form-group">
                  <label>Variant A</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="A varianti"
                    value={options[0]}
                    onChange={(e) => handleOptionChange(0, e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Variant B</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="B varianti"
                    value={options[1]}
                    onChange={(e) => handleOptionChange(1, e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Variant C</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="C varianti"
                    value={options[2]}
                    onChange={(e) => handleOptionChange(2, e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Variant D</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="D varianti"
                    value={options[3]}
                    onChange={(e) => handleOptionChange(3, e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>To'g'ri javob varianti</label>
                <select
                  className="form-control"
                  value={correctIndex}
                  onChange={(e) => setCorrectIndex(e.target.value)}
                >
                  <option value={0}>Variant A</option>
                  <option value={1}>Variant B</option>
                  <option value={2}>Variant C</option>
                  <option value={3}>Variant D</option>
                </select>
              </div>

              <div className="form-group">
                <label>To'g'ri javob izohi / Tushuntirish</label>
                <textarea
                  className="form-control"
                  rows={2}
                  placeholder="Foydalanuvchiga to'g'ri javob sababini tushuntiring..."
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* RIDDLE FIELDS */}
          {type === 'riddle' && (
            <div>
              <div className="form-group">
                <label>Maslahat (Hint - ixtiyoriy)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Topishga yordam beruvchi kichik maslahat..."
                  value={hint}
                  onChange={(e) => setHint(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>To'g'ri yechim va javob *</label>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="Jumboqning to'liq yechimi va javobini yozing..."
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
            <button
              type="submit"
              className="btn-primary"
              style={{ flex: 1, justifyContent: 'center' }}
            >
              💾 Saqlash
            </button>
            {!editingQuestion && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => saveAndProceed(true)}
                style={{ flex: 1, justifyContent: 'center', borderColor: 'var(--primary)', color: '#a5b4fc' }}
                title="Saqlab, shu mavzuga keyingi savolni qo'shish"
              >
                ➕ Saqlash va yana qo'shish
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
