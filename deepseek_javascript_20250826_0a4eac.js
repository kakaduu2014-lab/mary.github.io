const { 
    Star, Heart, Users, MessageCircle, Brain, 
    Palette, Shield, Zap, Crown, Trophy 
} = LucideReact;

const { useState } = React;

const SoftSkillsTest = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [drawingAnswer, setDrawingAnswer] = useState('');

  const skills = {
    emotional: { name: 'Емоційний інтелект', icon: Heart, color: 'text-pink-500' },
    empathy: { name: 'Емпатія', icon: Users, color: 'text-blue-500' },
    communication: { name: 'Комунікація', icon: MessageCircle, color: 'text-green-500' },
    teamwork: { name: 'Командна робота', icon: Users, color: 'text-purple-500' },
    critical: { name: 'Критичне мислення', icon: Brain, color: 'text-indigo-500' },
    creativity: { name: 'Креативність', icon: Palette, color: 'text-orange-500' },
    responsibility: { name: 'Відповідальність', icon: Shield, color: 'text-gray-600' },
    resilience: { name: 'Стійкість та адаптивність', icon: Zap, color: 'text-yellow-500' },
    leadership: { name: 'Лідерство', icon: Crown, color: 'text-red-500' },
    confidence: { name: 'Самооцінка та впевненість', icon: Trophy, color: 'text-cyan-500' }
  };

  const questions = [
    {
      type: 'situation',
      question: 'Твій друг сумний, бо загубив улюблену іграшку. Що ти робитимеш?',
      image: '😢🧸',
      options: [
        { text: 'Скажу: "Не переживай, це лише іграшка"', skills: { critical: 1 } },
        { text: 'Обійму і запропоную разом пошукати', skills: { empathy: 3, emotional: 2 } },
        { text: 'Поділюся своєю іграшкою', skills: { empathy: 2, responsibility: 1 } }
      ]
    },
    {
      type: 'situation',
      question: 'Під час групової гри діти не можуть домовитися про правила. Твоя дія?',
      image: '👥❓',
      options: [
        { text: 'Запропоную всім сісти в коло і послухати кожного', skills: { leadership: 3, communication: 2 } },
        { text: 'Піду грати в іншу гру', skills: { resilience: 1 } },
        { text: 'Скажу свою ідею найгучніше', skills: { confidence: 1, communication: 1 } }
      ]
    },
    {
      type: 'situation',
      question: 'Тебе попросили прибрати іграшки, але ти хочеш ще грати. Що робитимеш?',
      image: '🧹🎮',
      options: [
        { text: 'Швидко приберу, щоб потім спокійно грати', skills: { responsibility: 3, critical: 1 } },
        { text: 'Скажу, що прибиратиму пізніше', skills: { confidence: 1 } },
        { text: 'Запропоную зробити прибирання веселою грою', skills: { creativity: 2, responsibility: 2 } }
      ]
    },
    {
      type: 'situation',
      question: 'Твоя команда програє в грі. Як ти почуваєшся і що робиш?',
      image: '🏆❌',
      options: [
        { text: 'Засмучуюся, але кажу: "Наступного разу буде краще!"', skills: { resilience: 3, emotional: 2 } },
        { text: 'Злюся на товаришів по команді', skills: { emotional: -1 } },
        { text: 'Думаю, що ми можемо покращити нашу стратегію', skills: { critical: 2, teamwork: 2 } }
      ]
    },
    {
      type: 'situation',
      question: 'Новенький в класі сидить сам на перерві. Що ти зробиш?',
      image: '👤🆕',
      options: [
        { text: 'Підійду і запрошу грати разом', skills: { empathy: 2, communication: 2, leadership: 1 } },
        { text: 'Подивлюся, але нічого не робитиму', skills: {} },
        { text: 'Розкажу вчительці про нову дитину', skills: { responsibility: 1 } }
      ]
    },
    {
      type: 'drawing',
      question: 'Намалюй або опиши машину майбутнього, яка допоможе людям',
      placeholder: 'Опиши свою ідею...',
      skills: ['creativity', 'critical', 'empathy']
    },
    {
      type: 'building',
      question: 'З якими кубиками ти б будував мостик через річку?',
      image: '🌉🧱',
      options: [
        { text: 'Великі міцні кубики внизу, маленькі зверху', skills: { critical: 3, responsibility: 1 } },
        { text: 'Різнокольорові кубики для краси', skills: { creativity: 2 } },
        { text: 'Попросив би друзів допомогти обирати', skills: { teamwork: 2, communication: 1 } }
      ]
    },
    {
      type: 'problem',
      question: 'Як зробити так, щоб усі діти в групі мали однакову кількість цукерок?',
      image: '🍬👥',
      options: [
        { text: 'Порахувати цукерки і дітей, поділити порівну', skills: { critical: 3, responsibility: 2 } },
        { text: 'Дати кожному стільки, скільки хоче', skills: { empathy: 1 } },
        { text: 'Організувати гру, де виграють цукерки', skills: { creativity: 2, leadership: 1 } }
      ]
    },
    {
      type: 'self',
      question: 'Як часто ти допомагаєш іншим без прохання?',
      options: [
        { text: 'Завжди, коли бачу, що треба допомогти', skills: { empathy: 3, responsibility: 2 } },
        { text: 'Іноді, коли маю настрій', skills: { empathy: 1 } },
        { text: 'Рідко, тільки якщо попросять', skills: {} }
      ]
    },
    {
      type: 'self',
      question: 'Що ти робиш, коли не знаєш відповіді на питання?',
      options: [
        { text: 'Намагаюся здогадатися або придумати щось нове', skills: { creativity: 2, confidence: 1 } },
        { text: 'Кажу чесно, що не знаю, і прошу пояснити', skills: { confidence: 2, communication: 2 } },
        { text: 'Мовчу і сподіваюся, що не запитають мене', skills: { confidence: -1 } }
      ]
    },
    {
      type: 'self',
      question: 'Коли ти відчуваєш сильні емоції (злість, сум), що робиш?',
      options: [
        { text: 'Роблю глибокий вдих і намагаюся заспокоїтися', skills: { emotional: 3, resilience: 2 } },
        { text: 'Розказую комусь про свої почуття', skills: { emotional: 2, communication: 2 } },
        { text: 'Чекаю, поки само пройде', skills: { resilience: 1 } }
      ]
    },
    {
      type: 'self',
      question: 'Як ти ставишся до нових завдань?',
      options: [
        { text: 'Радію можливості спробувати щось нове!', skills: { confidence: 3, resilience: 2 } },
        { text: 'Трохи хвилююся, але беруся за справу', skills: { resilience: 2, confidence: 1 } },
        { text: 'Хочу, щоб мені хтось допоміг', skills: { teamwork: 1 } }
      ]
    }
  ];

  const handleAnswer = (answer) => {
    const newAnswers = { ...answers };
    
    if (questions[currentQuestion].type === 'drawing') {
      newAnswers[currentQuestion] = { type: 'creative', content: drawingAnswer };
      if (drawingAnswer.length > 20) {
        newAnswers[currentQuestion].skills = { creativity: 3, critical: 1 };
      } else if (drawingAnswer.length > 5) {
        newAnswers[currentQuestion].skills = { creativity: 2 };
      }
    } else {
      newAnswers[currentQuestion] = answer;
    }
    
    setAnswers(newAnswers);
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setDrawingAnswer('');
    } else {
      calculateResults(newAnswers);
    }
  };

  const calculateResults = (allAnswers) => {
    const skillScores = {};
    Object.keys(skills).forEach(skill => skillScores[skill] = 0);
    
    Object.values(allAnswers).forEach(answer => {
      if (answer.skills) {
        Object.entries(answer.skills).forEach(([skill, score]) => {
          skillScores[skill] = (skillScores[skill] || 0) + score;
        });
      }
    });
    
    const maxScore = Math.max(...Object.values(skillScores));
    if (maxScore > 0) {
      Object.keys(skillScores).forEach(skill => {
        skillScores[skill] = Math.round((skillScores[skill] / maxScore) * 100);
      });
    }
    
    setAnswers({ ...allAnswers, results: skillScores });
    setShowResults(true);
  };

  const getTopSkills = () => {
    if (!answers.results) return [];
    return Object.entries(answers.results)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3);
  };

  const RadarChart = ({ data }) => {
    const size = 300;
    const center = size / 2;
    const maxRadius = 120;
    
    const skillKeys = Object.keys(skills);
    const points = skillKeys.map((skill, index) => {
      const angle = (index / skillKeys.length) * 2 * Math.PI - Math.PI / 2;
      const value = data[skill] || 0;
      const radius = (value / 100) * maxRadius;
      return {
        x: center + Math.cos(angle) * radius,
        y: center + Math.sin(angle) * radius,
        labelX: center + Math.cos(angle) * (maxRadius + 30),
        labelY: center + Math.sin(angle) * (maxRadius + 30),
        skill,
        value,
        angle
      };
    });
    
    const pathData = points.map((point, index) => 
      `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
    ).join(' ') + ' Z';
    
    return (
      React.createElement('div', { className: 'flex justify-center mb-8' },
        React.createElement('svg', { 
          width: size + 100, 
          height: size + 100, 
          className: 'overflow-visible' 
        },
          [20, 40, 60, 80, 100].map(percent =>
            React.createElement('circle', {
              key: percent,
              cx: center,
              cy: center,
              r: (percent / 100) * maxRadius,
              fill: 'none',
              stroke: '#e5e7eb',
              strokeWidth: '1'
            })
          ),
          
          skillKeys.map((skill, index) => {
            const angle = (index / skillKeys.length) * 2 * Math.PI - Math.PI / 2;
            const endX = center + Math.cos(angle) * maxRadius;
            const endY = center + Math.sin(angle) * maxRadius;
            return React.createElement('line', {
              key: skill,
              x1: center,
              y1: center,
              x2: endX,
              y2: endY,
              stroke: '#e5e7eb',
              strokeWidth: '1'
            });
          }),
          
          React.createElement('path', {
            d: pathData,
            fill: 'rgba(59, 130, 246, 0.2)',
            stroke: '#3b82f6',
            strokeWidth: '2'
          }),
          
          points.map(point => {
            const SkillIcon = skills[point.skill].icon;
            return React.createElement('g', { key: point.skill },
              React.createElement('circle', {
                cx: point.x,
                cy: point.y,
                r: '4',
                fill: '#3b82f6'
              }),
              React.createElement('foreignObject', {
                x: point.labelX - 40,
                y: point.labelY - 30,
                width: '80',
                height: '60'
              },
                React.createElement('div', { 
                  className: 'flex flex-col items-center text-xs text-center',
                  xmlns: 'http://www.w3.org/1999/xhtml'
                },
                  React.createElement(SkillIcon, { 
                    className: `w-4 h-4 mb-1 ${skills[point.skill].color}` 
                  }),
                  React.createElement('span', { 
                    className: 'font-medium' 
                  }, skills[point.skill].name),
                  React.createElement('span', { 
                    className: 'text-gray-500' 
                  }, `${point.value}%`)
                )
              )
            );
          })
        )
      )
    );
  };

  if (showResults) {
    const topSkills = getTopSkills();
    
    return (
      React.createElement('div', { className: 'max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg' },
        React.createElement('div', { className: 'text-center mb-8' },
          React.createElement('h2', { className: 'text-3xl font-bold text-gray-800 mb-2' }, '🎉 Твої суперсили готові!'),
          React.createElement('p', { className: 'text-gray-600' }, 'Ось що показав тест твоїх софт скілз')
        ),
        
        React.createElement(RadarChart, { data: answers.results }),
        
        React.createElement('div', { className: 'grid md:grid-cols-2 gap-6' },
          React.createElement('div', { className: 'bg-gradient-to-r from-yellow-100 to-orange-100 p-6 rounded-lg' },
            React.createElement('h3', { className: 'text-xl font-bold mb-4 flex items-center' },
              React.createElement(Trophy, { className: 'w-6 h-6 text-yellow-600 mr-2' }),
              'Твої найсильніші навички'
            ),
            topSkills.map(([skill, score], index) => {
              const SkillIcon = skills[skill].icon;
              return React.createElement('div', { 
                key: skill, 
                className: 'flex items-center mb-3 p-3 bg-white rounded-lg shadow-sm' 
              },
                React.createElement('div', { 
                  className: 'flex items-center justify-center w-8 h-8 bg-yellow-100 rounded-full mr-3' 
                },
                  React.createElement('span', { 
                    className: 'text-yellow-600 font-bold' 
                  }, index + 1)
                ),
                React.createElement(SkillIcon, { 
                  className: `w-5 h-5 mr-3 ${skills[skill].color}` 
                }),
                React.createElement('div', { className: 'flex-1' },
                  React.createElement('p', { className: 'font-medium' }, skills[skill].name),
                  React.createElement('div', { className: 'w-full bg-gray-200 rounded-full h-2 mt-1' },
                    React.createElement('div', { 
                      className: 'bg-yellow-500 h-2 rounded-full transition-all duration-500',
                      style: { width: `${score}%` }
                    })
                  )
                ),
                React.createElement('span', { 
                  className: 'text-sm font-medium text-gray-600 ml-2' 
                }, `${score}%`)
              );
            })
          ),
          
          React.createElement('div', { className: 'bg-gradient-to-r from-blue-100 to-purple-100 p-6 rounded-lg' },
            React.createElement('h3', { className: 'text-xl font-bold mb-4 flex items-center' },
              React.createElement(Star, { className: 'w-6 h-6 text-blue-600 mr-2' }),
              'Рекомендації для розвитку'
            ),
            React.createElement('div', { className: 'space-y-4' },
              React.createElement('div', { className: 'p-4 bg-white rounded-lg shadow-sm' },
                React.createElement('h4', { className: 'font-medium text-blue-800 mb-2' }, 'Для батьків:'),
                React.createElement('ul', { className: 'text-sm text-gray-600 space-y-1' },
                  React.createElement('li', null, '• Заохочуйте дитину виражати свої емоції словами'),
                  React.createElement('li', null, '• Давайте можливість приймати рішення самостійно'),
                  React.createElement('li', null, '• Створюйте ситуації для командної роботи')
                )
              ),
              
              React.createElement('div', { className: 'p-4 bg-white rounded-lg shadow-sm' },
                React.createElement('h4', { className: 'font-medium text-purple-800 mb-2' }, 'Ігри та вправи:'),
                React.createElement('ul', { className: 'text-sm text-gray-600 space-y-1' },
                  React.createElement('li', null, '• Рольові ігри з різними ситуаціями'),
                  React.createElement('li', null, '• Творчі проєкти та експерименти'),
                  React.createElement('li', null, '• Обговорення фільмів та книг')
                )
              )
            )
          )
        ),
        
        React.createElement('div', { className: 'text-center mt-8' },
          React.createElement('button', { 
            onClick: () => window.location.reload(),
            className: 'px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md' 
          }, 'Пройти тест ще раз')
        )
      )
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    React.createElement('div', { className: 'max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg' },
      React.createElement('div', { className: 'mb-6' },
        React.createElement('div', { className: 'flex justify-between items-center mb-2' },
          React.createElement('span', { className: 'text-sm text-gray-500' }, `Питання ${currentQuestion + 1} з ${questions.length}`),
          React.createElement('span', { className: 'text-sm text-gray-500' }, `${Math.round(progress)}%`)
        ),
        React.createElement('div', { className: 'w-full bg-gray-200 rounded-full h-2' },
          React.createElement('div', { 
            className: 'bg-blue-500 h-2 rounded-full transition-all duration-300',
            style: { width: `${progress}%` }
          })
        )
      ),

      React.createElement('div', { className: 'mb-8' },
        question.image && React.createElement('div', { className: 'text-center text-6xl mb-4' }, question.image),
        React.createElement('h2', { className: 'text-xl font-bold text-gray-800 mb-6' }, question.question),

        question.type === 'drawing' ?
          React.createElement('div', null,
            React.createElement('textarea', {
              value: drawingAnswer,
              onChange: (e) => setDrawingAnswer(e.target.value),
              placeholder: question.placeholder,
              className: 'w-full p-4 border-2 border-gray-200 rounded-lg resize-none',
              rows: '4'
            }),
            React.createElement('button', {
              onClick: () => handleAnswer({ type: 'creative', content: drawingAnswer }),
              disabled: drawingAnswer.length < 5,
              className: 'mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors'
            }, 'Далі')
          )
        :
          React.createElement('div', { className: 'space-y-3' },
            question.options.map((option, index) =>
              React.createElement('button', {
                key: index,
                onClick: () => handleAnswer(option),
                className: 'w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors'
              }, option.text)
            )
          )
      )
    )
  );
};

ReactDOM.render(React.createElement(SoftSkillsTest), document.getElementById('root'));