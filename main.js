document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  const generateBtn = document.getElementById('generate-btn');
  const numbersContainer = document.getElementById('lotto-numbers');
  const body = document.body;

  // --- Theme Management ---
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    body.setAttribute('data-theme', savedTheme);
    updateToggleButton(savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    body.setAttribute('data-theme', 'dark');
    updateToggleButton('dark');
  }

  themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    if (currentTheme === 'dark') {
      body.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
      updateToggleButton('light');
    } else {
      body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      updateToggleButton('dark');
    }
  });

  function updateToggleButton(theme) {
    themeToggle.textContent = theme === 'dark' ? '☀️ 라이트 모드' : '🌙 다크 모드';
  }

  // --- Lotto Logic ---
  generateBtn.addEventListener('click', () => {
    generateLottoNumbers();
  });

  function generateLottoNumbers() {
    const numbers = [];
    while (numbers.length < 6) {
      const num = Math.floor(Math.random() * 45) + 1;
      if (!numbers.includes(num)) {
        numbers.push(num);
      }
    }
    numbers.sort((a, b) => a - b);
    displayNumbers(numbers);
  }

  function displayNumbers(numbers) {
    numbersContainer.innerHTML = '';
    numbers.forEach((num, index) => {
      const ball = document.createElement('div');
      ball.className = 'number-ball ' + getColorClass(num);
      ball.textContent = num;
      ball.style.animationDelay = `${index * 0.1}s`;
      numbersContainer.appendChild(ball);
    });
  }

  function getColorClass(num) {
    if (num <= 10) return 'n-yellow';
    if (num <= 20) return 'n-blue';
    if (num <= 30) return 'n-red';
    if (num <= 40) return 'n-gray';
    return 'n-green';
  }
});
