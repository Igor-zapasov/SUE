
const zipPath = "files/proba.zip"; 

// Получаем кнопку по ID
const downloadBtn = document.getElementById('downloadBtn');

// Добавляем обработчик клика
downloadBtn.addEventListener('click', () => {
    const a = document.createElement('a');  // создаём ссылку
    a.href = zipPath;                        // путь к ZIP
    a.download = "";        // имя скачиваемого файла
    a.click();                               // имитируем клик
});

// Плавное появление блоков при прокрутке
const animatedElements = document.querySelectorAll('[data-animate]');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
});
animatedElements.forEach(el => observer.observe(el));

