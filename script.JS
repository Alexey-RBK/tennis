 //_____________________________________ГЛАВНАЯ______________________________________

document.addEventListener('DOMContentLoaded', () => {
    // Собираем все блоки с классом animated-block
    const blocks = document.querySelectorAll('.animated-block');
    
    // Функция для анимации блока
    function animateBlock(element) {
        element.classList.add('visible');
    }
    
    // Функция проверки видимости блока
    function isElementInView(element) {
        const rect = element.getBoundingClientRect();
        return rect.top >= 0 && rect.bottom <= window.innerHeight;
    }
    
    // Обработка прокрутки
    function handleScroll() {
        blocks.forEach((block, index) => {
            // Определяем задержку в зависимости от класса
            let delay = 0;
            if (block.classList.contains('logo_2')) {
                delay = 0.2;
            } else if (block.classList.contains('passage')) {
                delay = 0.4;
            } else if (block.classList.contains('button_sign_up')) {
                delay = 0.6;
            }
            
            if (isElementInView(block)) {
                setTimeout(() => {
                    animateBlock(block);
                }, delay * 1000);
            }
        });
    }
    
    // Добавляем обработчик прокрутки
    window.addEventListener('scroll', () => {
        handleScroll();
    });
    
    // Запускаем анимацию при загрузке
    handleScroll();
});


document.addEventListener('DOMContentLoaded', () => {
    // Получаем элемент canvas
const canvas = document.getElementById('canvasCurve');
const ctx = canvas.getContext('2d');

// Устанавливаем фиксированную высоту
const fixedHeight = 1000; // Укажите желаемую высоту

// Функция для рисования кривой
function drawCurve() {
    // Обновляем ширину canvas
    canvas.width = window.innerWidth;
    // Сохраняем фиксированную высоту
    canvas.height = fixedHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Рисование кривой
    ctx.beginPath();
    ctx.moveTo(0, canvas.height * 1); // Начальная точка
    ctx.bezierCurveTo(
        canvas.width * 1.8, canvas.height * 0.8,
        canvas.width * 0.4, canvas.height * 0.4,
        canvas.width * 1, canvas.height * 0
    ); // Контрольные и конечная точки
    ctx.strokeStyle = '#556832';
    ctx.lineWidth = 2;
    ctx.stroke();
}

// Обработчик изменения размера окна
window.addEventListener('resize', drawCurve);

// Вызываем функцию при загрузке страницы
drawCurve();

});



document.addEventListener('DOMContentLoaded', () => {
    // Получаем основной контейнер
    const mainContainer = document.querySelector('.two_page');
    
    // Функция для анимации элементов
    function animateElements(elements, delay) {
        elements.forEach((element, index) => {
            setTimeout(() => {
                element.style.transform = 'translateX(0)';
                element.style.opacity = '1';
            }, delay * (index + 1));
        });
    }

    // Создаем Intersection Observer
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    // Получаем все элементы для анимации
                    const elementsToAnimate = document.querySelectorAll(
                        '.container_two_page, .container_main_information, .container_into, .information_or_club, .Logo_3, .text, .canvasCurve'
                    );
                    
                    // Анимация для container_picture_1
                    const pictureContainer = document.querySelector('.container_picture_1');
                    pictureContainer.style.transform = 'translateX(0)';
                    pictureContainer.style.opacity = '1';
                    
                    // Запускаем анимацию для остальных элементов
                    animateElements(elementsToAnimate, 100);
                    
                    // Отписываемся от наблюдателя после выполнения анимации
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 } // Анимация срабатывает когда 50% элемента в видимой области
    );

    // Начинаем наблюдение за основным контейнером
    observer.observe(mainContainer);
});



document.addEventListener('DOMContentLoaded', () => {
  const windowContainer = document.querySelector('.window-container');
  const windowMask = document.querySelector('.window-mask');
  const contentImg = document.querySelector('.window-content img');
  
  if (!windowContainer || !contentImg) return;

  let ticking = false;
  const intensity = 0.3; // Интенсивность эффекта (0.1-0.5)

  const updatePosition = () => {
    const containerRect = windowContainer.getBoundingClientRect();
    const scrollProgress = (window.scrollY - containerRect.top) / 
                         (containerRect.height + window.innerHeight);
    
    const imgHeight = contentImg.offsetHeight;
    const maxOffset = imgHeight - windowMask.offsetHeight;
    const offsetY = -scrollProgress * maxOffset * intensity;

    contentImg.style.transform = `translateY(${offsetY}px)`;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updatePosition);
      ticking = true;
    }
  });

  window.addEventListener('resize', updatePosition);
  updatePosition();
});



document.addEventListener('DOMContentLoaded', () => {
   const windowContainer = document.querySelector('.window-container');
 const windowMask = document.querySelector('.window-mask_2');
 const contentImg = document.querySelector('.window-content_2 img');
  
  if (!windowContainer || !contentImg) return;

  let ticking = false;
  const intensity = 0.3; // Интенсивность эффекта (0.1-0.5)

  const updatePosition = () => {
  const containerRect = windowContainer.getBoundingClientRect();
  
  // Расчёт прогресса прокрутки
  const scrollProgress = (window.scrollY - containerRect.top) / 
                       (containerRect.height + window.innerHeight);
  
  const imgHeight = contentImg.offsetHeight;
  const maskHeight = windowMask.offsetHeight;
  const maxOffset = imgHeight - maskHeight; // Макс. возможное смещение
  
  // Базовый расчёт смещения
  let offsetY = -scrollProgress * maxOffset * intensity;
  
  // КРИТИЧНЫЕ ОГРАНИЧЕНИЯ:
  // 1. Не позволяем картинке уйти НИЖЕ нижней границы контейнера
  const minAllowedOffset = -maxOffset; // Максимально вниз
  // 2. Не позволяем картинке уйти ВЫШЕ верхней границы контейнера
  const maxAllowedOffset = 0; // Максимально вверх (0px)
  
  // Принудительно ограничиваем offsetY в допустимом диапазоне
  offsetY = Math.max(minAllowedOffset, Math.min(maxAllowedOffset, offsetY));
  
  // Применяем трансформацию
  contentImg.style.transform = `translateY(${offsetY}px)`;
  ticking = false;
};

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updatePosition);
      ticking = true;
    }
  });

  window.addEventListener('resize', updatePosition);
  updatePosition();
});



document.addEventListener('DOMContentLoaded', () => {
function adaptYandexMap() {
  const wrapper = document.getElementById('map-wrapper');
  if (!wrapper) return;

  // Получаем текущую ширину контейнера
  const containerWidth = wrapper.offsetWidth;


  // Сохраняем соотношение сторон 1:1 (600×600)
  const aspectRatio = 1;
  const height = containerWidth * aspectRatio;

  // Находим iframe (карту) внутри контейнера
  const iframe = wrapper.querySelector('iframe');
  if (iframe) {
    iframe.style.height = `${height}px`;
  } else {
    // Если iframe ещё не загрузился, пробуем ещё раз через 100 мс
    setTimeout(adaptYandexMap, 100);
  }
}

// Вызываем при загрузке страницы
window.addEventListener('load', adaptYandexMap);


// Перезапускаем при изменении размера окна
window.addEventListener('resize', adaptYandexMap);

});


document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.animate-bottom');

  // Создаём наблюдатель
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Добавляем задержку для каждого элемента (index * 200ms)
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 200);
        
        // Отключаем наблюдение за этим элементом (чтобы не срабатывало повторно)
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2, // Элемент считается видимым, когда 20% его в зоне просмотра
    rootMargin: '0px 0px -50px 0px' // Смещение нижней границы (раньше срабатывает)
  });

  // Наблюдаем за всеми анимируемыми элементами
  animatedElements.forEach(element => {
    observer.observe(element);
  });
});


document.addEventListener('DOMContentLoaded', () => {
  const element = document.querySelector('.container_beginner');
  const container = document.querySelector('.background-container');

  function updatePosition() {
    const rect = element.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    // 1. Рассчитываем позицию элемента относительно контейнера
    const elementTop = rect.top;
    const containerBottom = containerRect.bottom;

    // 2. Определяем, насколько элемент «вытащили» вверх
    const pullUp = containerBottom - elementTop;

    // 3. Устанавливаем порог активации (например, когда элемент на 30% в зоне видимости)
    const threshold = 100; // пикселей


    if (pullUp > threshold) {
      // Элемент достаточно «вытащен» — показываем его
      element.style.bottom = '5vh';
      element.style.opacity = '1';
    } else {
      // Иначе — скрываем внизу
      element.style.bottom = '-20vh';
      element.style.opacity = '0';
    }
  }

  // Первоначальный расчёт
  updatePosition();

  // Обновление при скролле и ресайзе
  window.addEventListener('scroll', updatePosition);
  window.addEventListener('resize', updatePosition);
});


document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.background-container');

  function updateDarken() {
    const rect = container.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // 1. Рассчитываем видимую часть блока
    const visibleTop = Math.max(rect.top, 0);
    const visibleBottom = Math.min(rect.bottom, windowHeight);
    const visibleHeight = visibleBottom - visibleTop;

    // 2. Нормализуем: 0 = не виден, 1 = полностью виден
    const visibility = visibleHeight / rect.height;

    // 3. ПРЯМАЯ зависимость: чем больше видно, тем сильнее затемнение!
    const darken = visibility; // Главное изменение: убрали `1 -`


    // 4. Ограничиваем 0–0.8 (можно настроить)
    const opacity = Math.max(0, Math.min(darken * 0.8, 0.8));

    // 5. Применяем
    container.style.setProperty('--darken', opacity); 
  }

  // Первоначальный расчёт
  updateDarken();

  // Обновление при скролле и ресайзе
  window.addEventListener('scroll', updateDarken);
  window.addEventListener('resize', updateDarken);
});


//______________________________СТРАНИЦА БРОНЬ _________________________________________//



document.addEventListener('DOMContentLoaded', () => {
  const windowContainer = document.querySelector('.window-container_book_court');
  const windowMask = document.querySelector('.window-mask_book_court');
  const contentImg = document.querySelector('.window-content_book_court img');
  
  if (!windowContainer || !contentImg) return;

  let ticking = false;
  const intensity = 0.3; // Интенсивность эффекта (0.1-0.5)

  const updatePosition = () => {
  const containerRect = windowContainer.getBoundingClientRect();
  
  // Расчёт прогресса прокрутки
  const scrollProgress = (window.scrollY - containerRect.top) / 
                       (containerRect.height + window.innerHeight);
  
  const imgHeight = contentImg.offsetHeight;
  const maskHeight = windowMask.offsetHeight;
  const maxOffset = imgHeight - maskHeight; // Макс. возможное смещение
  
  // Базовый расчёт смещения
  let offsetY = -scrollProgress * maxOffset * intensity;
  
  // КРИТИЧНЫЕ ОГРАНИЧЕНИЯ:
  // 1. Не позволяем картинке уйти НИЖЕ нижней границы контейнера
  const minAllowedOffset = -maxOffset; // Максимально вниз
  // 2. Не позволяем картинке уйти ВЫШЕ верхней границы контейнера
  const maxAllowedOffset = 0; // Максимально вверх (0px)
  
  // Принудительно ограничиваем offsetY в допустимом диапазоне
  offsetY = Math.max(minAllowedOffset, Math.min(maxAllowedOffset, offsetY));
  
  // Применяем трансформацию
  contentImg.style.transform = `translateY(${offsetY}px)`;
  ticking = false;
};

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updatePosition);
      ticking = true;
    }
  });

  window.addEventListener('resize', updatePosition);
  updatePosition();
});


document.addEventListener('DOMContentLoaded', () => {
  const windowContainer = document.querySelector('.window-container_book_court');
  const windowMask = document.querySelector('.window-mask_2_book_court');
  const contentImg = document.querySelector('.window-content_2_book_court img');
  
  if (!windowContainer || !contentImg) return;

  let ticking = false;
  const intensity = 0.3; // Интенсивность эффекта (0.1-0.5)

  const updatePosition = () => {
  const containerRect = windowContainer.getBoundingClientRect();
  
  // Расчёт прогресса прокрутки
  const scrollProgress = (window.scrollY - containerRect.top) / 
                       (containerRect.height + window.innerHeight);
  
  const imgHeight = contentImg.offsetHeight;
  const maskHeight = windowMask.offsetHeight;
  const maxOffset = imgHeight - maskHeight; // Макс. возможное смещение
  
  // Базовый расчёт смещения
  let offsetY = -scrollProgress * maxOffset * intensity;
  
  // КРИТИЧНЫЕ ОГРАНИЧЕНИЯ:
  // 1. Не позволяем картинке уйти НИЖЕ нижней границы контейнера
  const minAllowedOffset = -maxOffset; // Максимально вниз
  // 2. Не позволяем картинке уйти ВЫШЕ верхней границы контейнера
  const maxAllowedOffset = 0; // Максимально вверх (0px)
  
  // Принудительно ограничиваем offsetY в допустимом диапазоне
  offsetY = Math.max(minAllowedOffset, Math.min(maxAllowedOffset, offsetY));
  
  // Применяем трансформацию
  contentImg.style.transform = `translateY(${offsetY}px)`;
  ticking = false;
};

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updatePosition);
      ticking = true;
    }
  });

  window.addEventListener('resize', updatePosition);
  updatePosition();
});



document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.animate-bottom_2');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 150); // 150 мс между элементами

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px' // Чуть раньше срабатывает (опционально)
  });

  animatedElements.forEach(element => {
    observer.observe(element);
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.animate-bottom_3');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 150); // 150 мс между элементами

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px' // Чуть раньше срабатывает (опционально)
  });

  animatedElements.forEach(element => {
    observer.observe(element);
  });
});


//_____________________________________СТРАНИЦА Новичкам____________________________//


document.addEventListener('DOMContentLoaded', () => {
    // Получаем элемент canvas для Line_beginner_1
    const canvas = document.getElementById('Line_beginner_1');
    
    // Проверяем, существует ли canvas на странице
    if (!canvas) {
        console.warn('Canvas с id "Line_beginner_1" не найден на этой странице.');
        return; // Прекращаем выполнение, если canvas отсутствует
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
        console.error('Не удалось получить контекст canvas для "Line_beginner_1".');
        return;
    }

    // Устанавливаем фиксированную высоту
    const fixedHeight = 150;

    // Функция для рисования кривой
    function drawCurve() {
        // Обновляем ширину canvas
        canvas.width = window.innerWidth;
        // Сохраняем фиксированную высоту
        canvas.height = fixedHeight;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Рисование кривой
        ctx.beginPath();
        ctx.moveTo(0, canvas.height * 1); // Начальная точка
        ctx.bezierCurveTo(
            canvas.width * 0.2, canvas.height * 0.1,
            canvas.width * 0.5, canvas.height * 2,
            canvas.width * 1, canvas.height * 0
        );
        ctx.strokeStyle = '#FCFCEE';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    // Обработчик изменения размера окна
    window.addEventListener('resize', drawCurve);

    // Вызываем функцию при загрузке страницы
    drawCurve();
});


// Второй обработчик — уже с проверками (как у вас)
document.addEventListener('DOMContentLoaded', () => {
    // 1. Ищем canvas
    const canvas = document.getElementById('Line_beginner_2');

    // 2. Проверяем существование
    if (!canvas) {
        console.warn('Canvas с id "Line_beginner_2" не найден в DOM.');
        console.log('Доступные id на странице:', 
            Array.from(document.querySelectorAll('[id]'))
                .map(el => el.id)
        );
        return;
    }

    // 3. Проверяем контекст
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        console.error('Не удалось получить контекст canvas для "Line_beginner_2".');
        return;
    }

    // 4. Рисуем
    const fixedHeight = 180;
    function drawCurve() {
        canvas.width = window.innerWidth || 300;
        canvas.height = fixedHeight;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.beginPath();
        ctx.moveTo(0, canvas.height * 1);
        ctx.bezierCurveTo(
            canvas.width * 0.01, canvas.height * 0.01,
            canvas.width * 0.9, canvas.height * 1.9,
            canvas.width * 1, canvas.height * 0
        );
        ctx.strokeStyle = '#FCFCEE';
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    // 5. Обработчики
    window.addEventListener('resize', drawCurve);
    drawCurve();
});



document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.animate-bottom_4');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 150); // 150 мс между элементами

        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px' // Чуть раньше срабатывает (опционально)
  });

  animatedElements.forEach(element => {
    observer.observe(element);
  });
});


document.addEventListener('DOMContentLoaded', () => {
    // Получаем элемент canvas
const canvas = document.getElementById('canvas_club_information');
const ctx = canvas.getContext('2d');

// Устанавливаем фиксированную высоту
const fixedHeight = 180; // Укажите желаемую высоту

// Функция для рисования кривой
function drawCurve() {
    // Обновляем ширину canvas
    canvas.width = window.innerWidth;
    // Сохраняем фиксированную высоту
    canvas.height = fixedHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Рисование кривой
    ctx.beginPath();
    ctx.moveTo(0, canvas.height * 1); // Начальная точка
    ctx.bezierCurveTo(
        canvas.width * 1.2, canvas.height * 0,
        canvas.width * 0.4, canvas.height * 0.3,
        canvas.width * 1.8, canvas.height * 0.2
    ); // Контрольные и конечная точки
    ctx.strokeStyle = '#FCFCEE';
    ctx.lineWidth = 2;
    ctx.stroke();
}

// Обработчик изменения размера окна
window.addEventListener('resize', drawCurve);

// Вызываем функцию при загрузке страницы
drawCurve();

});


// __________________________________Страница о клубе________________________


document.addEventListener('DOMContentLoaded', () => {
    // Получаем элемент canvas
const canvas = document.getElementById('Line_information_club');
const ctx = canvas.getContext('2d');

// Устанавливаем фиксированную высоту
const fixedHeight = 120; // Укажите желаемую высоту

// Функция для рисования кривой
function drawCurve() {
    // Обновляем ширину canvas
    canvas.width = window.innerWidth;
    // Сохраняем фиксированную высоту
    canvas.height = fixedHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Рисование кривой
    ctx.beginPath();
        ctx.moveTo(0, canvas.height * 1);
        ctx.bezierCurveTo(
            canvas.width * 0.2, canvas.height * 0.1,
            canvas.width * 0.5, canvas.height * 2,
            canvas.width * 1, canvas.height * 0
        );
        ctx.strokeStyle = '#16302B';
        ctx.lineWidth = 2;
        ctx.stroke();
}

// Обработчик изменения размера окна
window.addEventListener('resize', drawCurve);

// Вызываем функцию при загрузке страницы
drawCurve();

});




// ____________________ТУРНИРЫ________________________________________________


document.addEventListener('DOMContentLoaded', function() {
  // Класс для управления таблицами табло
  class ScoreboardManager {
    constructor() {
      // Создаём все таблицы при инициализации
      this.tables = {
        current: this.createCurrentMatchTable(),
        tournament: this.createTournamentTable(),
        ranking: this.createRankingTable()
      };
      this.init();
    }

    init() {
      const selector = document.getElementById('table-selector');
      const container = document.getElementById('tables-container');

      // Проверяем, что элементы существуют
      if (!selector || !container) {
        console.error('Не найдены элементы: table-selector или tables-container');
        return;
      }

      // Отображаем таблицу по умолчанию
      this.showTable('current');

      // Обработчик смены таблицы
      selector.addEventListener('change', (e) => {
        const tableId = e.target.value;
        this.showTable(tableId);
      });
    }

    showTable(tableId) {
      // Скрываем все таблицы
      document.querySelectorAll('.score-table').forEach(table => {
        table.classList.remove('active');
      });

      // Показываем выбранную таблицу
      const table = this.tables[tableId];
      const container = document.getElementById('tables-container');

      if (!table.parentNode) {
        container.appendChild(table);
      }
      table.classList.add('active');
    }
    

    // Создаём таблицу текущего матча
    createCurrentMatchTable() {
      const table = document.createElement('table');
      table.className = 'score-table';
      table.innerHTML = `
        <thead>
          <tr>
            <th></th>
            <th>Финалист</th>
            <th>Полуфиналист</th>
            <th>1/4</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="player-name">Турнир профи</td>
            <td class="set-score">100</td>
            <td class="set-score">50</td>
            <td class="set-score">0</td>
          </tr>
          <tr>
            <td class="player-name">Турнир новичков</td>
            <td class="set-score">50</td>
            <td class="set-score">25</td>
            <td class="set-score">0</td>
          </tr>
        </tbody>
      `;
      return table;
    }

    // Создаём таблицу турнира
    createTournamentTable() {
      const table = document.createElement('table');
      table.className = 'score-table';
      table.innerHTML = `
        <thead>
          <tr>
            <th></th>
            <th>Финалист</th>
            <th>Полуфиналист</th>
            <th>1/4</th>
            <th>1/8</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="player-name">Большой турнир ТГТК</td>
            <td class="set-score">250</td>
            <td class="set-score">100</td>
            <td class="set-score">50</td>
            <td class="set-score">0</td>
          </tr>
          <tr>
            <td class="player-name">Турнир профи</td>
            <td class="set-score">150</td>
            <td class="set-score">100</td>
            <td class="set-score">40</td>
            <td class="set-score">0</td>
          </tr>
          <tr>
            <td class="player-name">Турнир новичков</td>
            <td class="set-score">90</td>
            <td class="set-score">50</td>
            <td class="set-score">25</td>
            <td class="set-score">0</td>
          </tr>
        </tbody>
      `;
      return table;
    }

    // Создаём рейтинг клуба
    createRankingTable() {
      const table = document.createElement('table');
      table.className = 'score-table';
      table.innerHTML = `
        <thead>
          <tr>
            <th></th>
            <th>Финалист</th>
            <th>Полуфиналист</th>
            <th>1/4</th>
            <th>1/8</th>
            <th>1/16</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="player-name">Большой турнир ТГТК</td>
            <td class="set-score">500</td>
            <td class="set-score">250</td>
            <td class="set-score">100</td>
            <td class="set-score">50</td>
            <td class="set-score">0</td>
          </tr>
          <tr>
            <td class="player-name">Турнир профи</td>
            <td class="set-score">250</td>
            <td class="set-score">120</td>
            <td class="set-score">80</td>
            <td class="set-score">40</td>
            <td class="set-score">0</td>
          </tr>
          <tr>
            <td class="player-name">Турнир новичков</td>
            <td class="set-score">150</td>
            <td class="set-score">90</td>
            <td class="set-score">50</td>
            <td class="set-score">25</td>
            <td class="set-score">0</td>
          </tr>
        </tbody>
      `;
      return table;
    }
  }

  // Инициализируем менеджер таблиц
  new ScoreboardManager();
});


document.addEventListener('DOMContentLoaded', function() {
  const galleryWrapper = document.querySelector('.gallery-wrapper');
  const photoItems = document.querySelector('.photo-items');
  const scrollLeftBtn = document.getElementById('scrollLeft');
  const scrollRightBtn = document.getElementById('scrollRight');

  // Ширина одного элемента + отступ
  const itemWidth = 250 + 20; // 250 px — ширина элемента, 20 px — gap

  // Обработчики для кнопок
  scrollLeftBtn.addEventListener('click', function() {
    galleryWrapper.scrollBy({
      left: -itemWidth,
      behavior: 'smooth'
    });
  });

  scrollRightBtn.addEventListener('click', function() {
    galleryWrapper.scrollBy({
      left: itemWidth,
      behavior: 'smooth'
    });
  });

  // Дополнительно: управление с клавиатуры
  document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft') {
      galleryWrapper.scrollBy({ left: -itemWidth, behavior: 'smooth' });
    } else if (e.key === 'ArrowRight') {
      galleryWrapper.scrollBy({ left: itemWidth, behavior: 'smooth' });
    }
  });

  // Опционально: скрываем кнопки, если нет прокрутки
  function updateButtonsVisibility() {
    const maxScroll = photoItems.scrollWidth - galleryWrapper.clientWidth;
    const currentScroll = galleryWrapper.scrollLeft;

    scrollLeftBtn.style.display = currentScroll > 10 ? 'block' : 'none';
    scrollRightBtn.style.display = currentScroll < maxScroll - 10 ? 'block' : 'none';
  }

  galleryWrapper.addEventListener('scroll', updateButtonsVisibility);
  window.addEventListener('resize', updateButtonsVisibility);

  // Инициализация видимости кнопок
  updateButtonsVisibility();
});


// ___________________________ШАПКА САЙТА_________________________________________


document.addEventListener('DOMContentLoaded', function() {
  // Получаем элементы
  const burgerMenu = document.querySelector('.burger-menu');
  const menuOverlay = document.getElementById('menuOverlay');
  const closeMenuBtn = document.querySelector('.close-menu');
  const menuLinks = menuOverlay.querySelectorAll('.mobile-menu a'); // Все ссылки внутри меню

  // Функция открытия меню
  function openMenu() {
    menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Блокируем прокрутку страницы
  }

  // Функция закрытия меню
  function closeMenuFunc() {
    menuOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Восстанавливаем прокрутку (auto может вызвать проблемы)
  }

  // Обработчик для бургер‑кнопки
  if (burgerMenu) {
    burgerMenu.addEventListener('click', openMenu);
  }

  // Обработчик для кнопки закрытия
  if (closeMenuBtn) {
    closeMenuBtn.addEventListener('click', closeMenuFunc);
  }

  // Закрываем меню при клике вне его области
  menuOverlay.addEventListener('click', function(e) {
    if (e.target === menuOverlay) {
      closeMenuFunc();
    }
  });

  // Дополнительно: закрытие по клавише Esc
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && menuOverlay.classList.contains('active')) {
      closeMenuFunc();
    }
  });

  // КРИТИЧНАЯ ДОПОЛНИТЕЛЬНАЯ ЗАЩИТА:
  // Блокируем клики по всем ссылкам внутри меню, если оно закрыто
  menuLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      // Если меню не активно, отменяем действие и останавливаем распространение события
      if (!menuOverlay.classList.contains('active')) {
        e.preventDefault();
        e.stopPropagation();
      }
    });
  });
});


// ___________________________КНОПКА НА ВВЕРХ_________________________________________


document.addEventListener('DOMContentLoaded', function() {
  const scrollBtn = document.getElementById('scrollToTopBtn');
  
  // Порог скрытия (в процентах от высоты документа)
  const HIDDEN_THRESHOLD = 0.9; // 90% — когда скрыть кнопку
  
  // Порог показа (в пикселях от верха)
  const VISIBLE_THRESHOLD = 300;

  function updateButtonVisibility() {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollPosition = window.scrollY;

    // Рассчитываем, насколько пользователь приблизился к низу
    const scrollBottom = scrollPosition + windowHeight;
    const bottomDistance = documentHeight - scrollBottom;
    
    // Если пользователь почти внизу (менее 10% осталось до конца)
    if (bottomDistance < documentHeight * (1 - HIDDEN_THRESHOLD)) {
      scrollBtn.classList.add('hidden');
    } 
    // Иначе показываем кнопку, если пользователь проскроллил достаточно вниз
    else if (scrollPosition > VISIBLE_THRESHOLD) {
      scrollBtn.classList.remove('hidden');
      scrollBtn.classList.add('visible');
    }
    // Если вверху — скрываем полностью
    else {
      scrollBtn.classList.remove('visible', 'hidden');
    }
  }

  // Плавная прокрутка наверх (безопасная версия)
  function smoothScrollToTop() {
    const startY = window.scrollY;
    const duration = 500; // мс
    let startTime = null;

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      
      // Плавная функция (ease-out)
      const progress = Math.min(timeElapsed / duration, 1);
      const easeOut = progress * (2 - progress);
      
      window.scrollTo(0, startY * (1 - easeOut));
      
      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    }
    
    requestAnimationFrame(animation);
  }

  // Обработчики событий
  window.addEventListener('scroll', updateButtonVisibility);
  scrollBtn.addEventListener('click', smoothScrollToTop);

  // Инициализация
  updateButtonVisibility();
});




// _________________________________________BACKEND__________________________________________________




// _______________Управление модальным окном регистрации___________________________________________


function initializeRegistrationModal() {
  const modal = document.getElementById('registration-modal');
  const openButtons = document.querySelectorAll('.button_sign_up');
  const closeButton = modal?.querySelector('.modal-close');
  const form = document.getElementById('registrationForm');

  function clearAllErrors() {
    document.querySelectorAll('.error-message').forEach(el => {
      el.textContent = '';
      el.style.display = 'none';
    });
  }

  function openModal() {
    if (modal) {
      modal.style.display = 'block';
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal() {
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
      if (form) form.reset();
      clearAllErrors();
    }
  }

  // Обработчики для открытия окна
  openButtons.forEach(button => {
    button.addEventListener('click', openModal);
  });

  // Обработчик для закрытия окна крестиком
  if (closeButton) {
    closeButton.addEventListener('click', closeModal);
  }

  // Закрытие по клавише ESC
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal?.style.display === 'block') {
      closeModal();
    }
  });

  // Запрет закрытия при клике вне окна
  modal?.addEventListener('click', function(e) {
    if (e.target === modal) {
      e.stopPropagation();
    }
  });
}


// ____________________Валидация формы регистрации___________________________________________


function setupValidation() {
  // 1. ФУНКЦИЯ ДЛЯ BLUR (с форматированием)
  // Вызывается, когда пользователь уходит с поля ФИО
  function validateFullNameOnBlur() {
    const input = document.getElementById('fullName');
    const value = input?.value.trim();
    const fullNameError = document.getElementById('fullNameError');

    if (!input || !fullNameError) return false;

    fullNameError.textContent = '';
    fullNameError.style.display = 'none';

    if (!value) return false;

    // Проверка на цифры
    if (/\d/.test(value)) {
      fullNameError.textContent = 'ФИО не должно содержать цифр';
      fullNameError.style.display = 'block';
      return false;
    }

    // Проверка на недопустимые символы
    if (/[^a-zA-Za-яА-ЯёЁ\s\-]/.test(value)) {
      fullNameError.textContent = 'ФИО может содержать только буквы, пробелы и дефисы';
      fullNameError.style.display = 'block';
      return false;
    }

    const words = value.split(' ').filter(word => word.length > 0);

    // Форматирование: только если есть 3 слова
    if (words.length === 3) {
      const formattedName = words.map(word =>
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      ).join(' ');

      // Обновляем только если значение изменилось
      if (input.value !== formattedName) {
        input.value = formattedName;
      }
    } else {
      fullNameError.textContent = 'Введите ФИО полностью (3 слова: фамилия, имя, отчество)';
      fullNameError.style.display = 'block';
      return false;
    }

    return true;
  }

  // 2. ФУНКЦИЯ ДЛЯ SUBMIT (без форматирования)
  // Вызывается при отправке формы — только проверка, без изменения текста
  function validateFullName() {
    const input = document.getElementById('fullName');
    const value = input?.value.trim();
    const fullNameError = document.getElementById('fullNameError');

    if (!input || !fullNameError) return false;

    fullNameError.textContent = '';
    fullNameError.style.display = 'none';

    if (!value) {
      fullNameError.textContent = 'Поле ФИО обязательно для заполнения';
      fullNameError.style.display = 'block';
      return false;
    }

    // Все проверки без форматирования
    if (/\d/.test(value)) {
      fullNameError.textContent = 'ФИО не должно содержать цифр';
      fullNameError.style.display = 'block';
      return false;
    }

    if (/[^a-zA-Za-яА-ЯёЁ\s\-]/.test(value)) {
      fullNameError.textContent = 'ФИО может содержать только буквы, пробелы и дефисы';
      fullNameError.style.display = 'block';
      return false;
    }

    const words = value.split(' ').filter(word => word.length > 0);
    if (words.length !== 3) {
      fullNameError.textContent = 'Введите ФИО полностью (3 слова: фамилия, имя, отчество)';
      fullNameError.style.display = 'block';
      return false;
    }

    return true; // Все проверки пройдены
  }






  // Форматирование телефона
  const phoneInput = document.getElementById('phone');
  if (phoneInput) {
    phoneInput.addEventListener('focus', function() {
      if (!this.value || this.value.trim() === '' || this.value === '+7') {
        this.value = '+7 ';
        this.setSelectionRange(3, 3);
      }
    });

    phoneInput.addEventListener('input', function(e) {
      const input = this;
      let value = input.value.replace(/\D/g, '');

      // Автозамена 8 на 7 в начале
      if (value.startsWith('8')) {
        value = '7' + value.substring(1);
      } else if (!value.startsWith('7')) {
        value = '7' + value;
      }

      let formatted = '+7';

      if (value.length >= 2) formatted += ' (';
      if (value.length >= 5) formatted += value.substring(1, 4) + ') ';
      else if (value.length > 1) formatted += value.substring(1, Math.min(value.length, 4));

      if (value.length >= 8) formatted += value.substring(4, 7) + '-';
      else if (value.length > 4) formatted += value.substring(4, Math.min(value.length, 7));

      if (value.length >= 10) formatted += value.substring(7, 9) + '-';
      else if (value.length > 7) formatted += value.substring(7, Math.min(value.length, 9));

      if (value.length >= 11) formatted += value.substring(9, 11);
      else if (value.length > 9) formatted += value.substring(9);

      input.value = formatted;
    });
  }


 function initializeCalendar() {
  const birthDateInput = document.getElementById('birthDate');
  const calendarModal = document.getElementById('calendarModal');
  const prevMonthBtn = document.getElementById('prevMonth');
  const nextMonthBtn = document.getElementById('nextMonth');
  const currentMonthEl = document.getElementById('currentMonth');
  const currentYearEl = document.getElementById('currentYear');
  const calendarGrid = document.getElementById('calendarGrid');
  const closeCalendarBtn = document.getElementById('closeCalendarBtn');
  const yearDropdown = document.getElementById('yearDropdown');
  const yearInput = document.getElementById('yearInput');
  const yearList = document.getElementById('yearList');
  const yearsScroller = document.getElementById('yearsScroller');
  const prevYearBtn = document.getElementById('prevYear');
  const nextYearBtn = document.getElementById('nextYear');

  // Начальная дата — 2004 год
  let currentDate = new Date(2004, 0, 1); // 1 января 2004 года
  let selectedDate = null;

  const months = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];

  document.getElementById('calendarTrigger').addEventListener('click', (e) => {
    e.preventDefault();
    openCalendar();
  });

  function isDateDisabled(date) {
    const today = new Date();
    const cleanDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const cleanToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    const minDate = new Date(cleanToday.getFullYear() - 120, cleanToday.getMonth(), cleanToday.getDate());
    const maxDate = new Date(cleanToday.getFullYear() - 13, cleanToday.getMonth(), cleanToday.getDate());

    return cleanDate < minDate || cleanDate > maxDate;
  }

  function renderCalendar(year, month) {
    calendarGrid.innerHTML = '';

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDay = (firstDay.getDay() + 6) % 7;

    // Заполняем предыдущими месяцами
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = 0; i < startDay; i++) {
      const dayNum = prevMonthLastDay - i;
      createDayElement(dayNum, 'disabled', null);
    }

    // Текущий месяц
    // Текущий месяц
for (let day = 1; day <= lastDay.getDate(); day++) {
  const date = new Date(year, month, day);
  const isDisabled = isDateDisabled(date);
  const isToday = date.toDateString() === new Date().toDateString();

  // Проверка, выбрана ли эта дата
  const isSelected = selectedDate &&
    selectedDate.getFullYear() === year &&
    selectedDate.getMonth() === month &&
    selectedDate.getDate() === day;

  createDayElement(day,
    isDisabled ? 'disabled' :
    isSelected ? 'selected' :
    isToday ? 'today' : '',
    date
  );
}


    currentMonthEl.textContent = months[month];
    currentYearEl.textContent = year;
  }

  function createDayElement(day, className, date) {
    const dayEl = document.createElement('div');
    dayEl.textContent = day;
    dayEl.className = `calendar-day ${className}`;

    if (date && !isDateDisabled(date)) {
      dayEl.addEventListener('click', () => {
        selectDate(date);
      });
      dayEl.style.cursor = 'pointer';
    } else {
      dayEl.style.cursor = 'default';
    }

    calendarGrid.appendChild(dayEl);
  }

function selectDate(date) {
  selectedDate = date; // Сохраняем выбранную дату
  const formattedDate = formatDateForInput(date);

  if (birthDateInput) {
    birthDateInput.value = formattedDate;

    // Имитируем событие blur для запуска валидации
    const blurEvent = new Event('blur');
    birthDateInput.dispatchEvent(blurEvent);
  }

  closeCalendar();
  validateBirthDate();
}


  function formatDateForInput(date) {
    if (!date || isNaN(date.getTime())) {
      throw new Error('Invalid date provided to formatDateForInput');
    }

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  }

function openCalendar() {
  calendarModal.style.display = 'flex';
  const calendarIcon = document.querySelector('.calendar-icon');
  const formGroup = document.querySelector('.form-group');

  formGroup.classList.add('calendar-open');
  calendarIcon.setAttribute('aria-disabled', 'true');

  // --- НАЧАЛО ДОБАВЛЕННОГО КОДА ---
  // Пытаемся получить дату из поля ввода
  if (birthDateInput && birthDateInput.value) {
    const manualDate = parseDateFromInput(birthDateInput.value);
    if (manualDate) {
      // Устанавливаем текущую дату как введённую вручную
      currentDate = new Date(manualDate.getFullYear(), manualDate.getMonth(), 1);
      selectedDate = manualDate;
    }
  }
  // --- КОНЕЦ ДОБАВЛЕННОГО КОДА ---

  renderCalendar(currentDate.getFullYear(), currentDate.getMonth());
}



function closeCalendar() {
  calendarModal.style.display = 'none';
  const calendarIcon = document.querySelector('.calendar-icon');
  const formGroup = document.querySelector('.form-group');

  formGroup.classList.remove('calendar-open');
  calendarIcon.removeAttribute('aria-disabled');
  hideYearDropdown();
}



  // Функции для работы с выпадающим списком годов
  function showYearDropdown() {
    yearDropdown.style.display = 'block';
    // Устанавливаем текущий год в поле ввода
    yearInput.value = currentDate.getFullYear();
    renderNearbyYears();
    yearInput.focus();
    // Прокручиваем к текущему году
    scrollToSelectedYear();
  }

  function hideYearDropdown() {
    yearDropdown.style.display = 'none';
  }

  function renderNearbyYears() {
    const currentYear = currentDate.getFullYear();
    yearList.innerHTML = '';

    // Генерируем годы от 1900 до 2100 (можно настроить диапазон)
    const startYear = 1900;
    const endYear = 2100;

    for (let year = startYear; year <= endYear; year++) {
      const yearEl = document.createElement('div');
      yearEl.textContent = year;
      yearEl.className = 'year-option';

      if (year === currentYear) {
        yearEl.classList.add('selected');
      }

      yearEl.addEventListener('click', () => {
        currentDate.setFullYear(year);
        currentYearEl.textContent = year;
        hideYearDropdown();
        renderCalendar(currentDate.getFullYear(), currentDate.getMonth());
      });

      yearList.appendChild(yearEl);
    }
  }

  function scrollToSelectedYear() {
    const selectedEl = yearList.querySelector('.selected');
    if (selectedEl) {
      yearsScroller.scrollTop = selectedEl.offsetTop - yearsScroller.offsetHeight / 2 + selectedEl.offsetHeight / 2;
    }
  }

    function findAndHighlightYear(yearToFind) {
  // Сбрасываем подсветку всех годов (класс 'found')
  document.querySelectorAll('.year-option.found').forEach(el => {
    el.classList.remove('found');
  });

  // Получаем все элементы годов, которые не выбраны (без класса 'selected')
  const yearOptions = yearList.querySelectorAll('.year-option:not(.selected)');
  let foundEl = null;

  // Перебираем все элементы и ищем тот, у которого текст совпадает с искомым годом
  yearOptions.forEach(el => {
    if (el.textContent.trim() === yearToFind.toString()) {
      foundEl = el;
    }
  });

  // Если нашли элемент, добавляем ему класс 'found' и прокручиваем к нему
  if (foundEl) {
    foundEl.classList.add('found');
    scrollToCenter(foundEl);
    return true;
  }

  return false;
}


function scrollToCenter(element) {
  const container = yearsScroller;
  const elementTop = element.offsetTop;
  const elementHeight = element.offsetHeight;
  const containerHeight = container.offsetHeight;

  const scrollTop = elementTop - (containerHeight / 2) + (elementHeight / 2);
  container.scrollTop = scrollTop;
}





  // Обработчик ввода в поле поиска года
yearInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    e.stopPropagation();
    e.preventDefault();

    const inputYear = parseInt(this.value, 10);
    if (inputYear && inputYear >= 1900 && inputYear <= 2100) {
      currentDate.setFullYear(inputYear);
      currentYearEl.textContent = inputYear;
      hideYearDropdown();
      renderCalendar(currentDate.getFullYear(), currentDate.getMonth());

      // ДОБАВЛЕН ВЫЗОВ ФУНКЦИИ — подсвечиваем найденный год
      findAndHighlightYear(inputYear);
    } else {
      alert('Пожалуйста, введите год в диапазоне 1900–2100');
      this.focus();
    }

    return false;
  }
});




  function addTemporaryYearOption(year) {
    // Удаляем предыдущий временный элемент, если есть
    const existingTemp = yearList.querySelector('.year-option.temp');
    if (existingTemp) {
      existingTemp.remove();
    }

    const tempEl = document.createElement('div');
    tempEl.textContent = year;
    tempEl.className = 'year-option temp found';
    tempEl.innerHTML = `${year} <span style="font-size: 11px; color: rgba(255,255,255,0.6)">(найден)</span>`;

    tempEl.addEventListener('click', () => {
      currentDate.setFullYear(year);
      currentYearEl.textContent = year;
      hideYearDropdown();
      renderCalendar(currentDate.getFullYear(), currentDate.getMonth());
    });

    yearList.appendChild(tempEl);
    // Прокручиваем к временному элементу и центрируем
    scrollToCenter(tempEl);
  }

  function setYearFromInput() {
    const inputYear = parseInt(yearInput.value, 10);
    if (inputYear && inputYear >= 1900 && inputYear <= 2100) {
      currentDate.setFullYear(inputYear);
      currentYearEl.textContent = inputYear;
      hideYearDropdown();
      renderCalendar(currentDate.getFullYear(), currentDate.getMonth());
    } else {
      alert('Пожалуйста, введите год в диапазоне 1900–2100');
      yearInput.focus();
    }
  }

  // Обработчики событий (продолжение)
  closeCalendarBtn.addEventListener('click', closeCalendar);

  currentYearEl.addEventListener('click', showYearDropdown);

  yearInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      setYearFromInput();
    }
  });

  prevMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar(currentDate.getFullYear(), currentDate.getMonth());
  });

  nextMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar(currentDate.getFullYear(), currentDate.getMonth());
  });

  prevYearBtn.addEventListener('click', () => {
    currentDate.setFullYear(currentDate.getFullYear() - 1);
    currentYearEl.textContent = currentDate.getFullYear();
    renderCalendar(currentDate.getFullYear(), currentDate.getMonth());

    // Обновляем и прокручиваем список годов, если открыт
    if (yearDropdown.style.display === 'block') {
      renderNearbyYears();
      scrollToSelectedYear();
      // Обновляем значение в поле ввода
      yearInput.value = currentDate.getFullYear();
    }
  });

  nextYearBtn.addEventListener('click', () => {
    currentDate.setFullYear(currentDate.getFullYear() + 1);
    currentYearEl.textContent = currentDate.getFullYear();
    renderCalendar(currentDate.getFullYear(), currentDate.getMonth());

    // Обновляем и прокручиваем список годов, если открыт
    if (yearDropdown.style.display === 'block') {
      renderNearbyYears();
      scrollToSelectedYear();
      // Обновляем значение в поле ввода
      yearInput.value = currentDate.getFullYear();
    }
  });

  // Закрытие выпадающего списка при клике вне его
  document.addEventListener('click', (e) => {
    if (!yearDropdown.contains(e.target) && e.target !== currentYearEl) {
      hideYearDropdown();
    }
  });

  calendarModal.addEventListener('click', (e) => {
    if (e.target === calendarModal) {
      closeCalendar();
    }
  });

  // Предотвращаем закрытие при клике внутри контента
  document.querySelector('.calendar-content').addEventListener('click', (e) => {
    e.stopPropagation();
  });

  if (birthDateInput) {
    birthDateInput.addEventListener('blur', function() {
      validateBirthDate();
    });
  }


if (birthDateInput) {
  // Обработчик для форматирования при вводе (автоматические точки)
  birthDateInput.addEventListener('input', function(e) {
    formatBirthDateWithCursor(this);
  });

  // Запрет на ввод нечисловых символов (кроме точки)
  birthDateInput.addEventListener('keypress', function(e) {
    if (!/[0-9.]/.test(e.key)) {
      e.preventDefault();
    }
  });

  // Сохранение валидации при потере фокуса
  birthDateInput.addEventListener('blur', function() {
    validateBirthDate();
  });
}


function formatBirthDateWithCursor(input) {
  const value = input.value;
  const selectionStart = input.selectionStart;
  const selectionEnd = input.selectionEnd;

  // Удаляем все нецифровые символы
  const digits = value.replace(/\D/g, '');
  let formatted = '';
  let cursorOffset = 0;

  for (let i = 0; i < digits.length; i++) {
    formatted += digits[i];

    if ((i === 1 || i === 3) && i < digits.length - 1) {
      formatted += '.';
      // Если курсор был после этой позиции, увеличиваем смещение
      if (selectionStart > i + cursorOffset + 1) {
        cursorOffset++;
      }
    }
  }

  input.value = formatted;

  // Восстанавливаем позицию курсора
  input.setSelectionRange(selectionStart + cursorOffset, selectionEnd + cursorOffset);
}



function parseDateFromInput(dateString) {
  // Убираем всё, кроме цифр
  const digits = dateString.replace(/\D/g, '');

  if (digits.length < 8) return null; // Нужно минимум 8 цифр (ДДММГГГГ)

  const day = parseInt(digits.substring(0, 2), 10);
  const month = parseInt(digits.substring(2, 4), 10) - 1; // Месяц в Date() от 0 до 11
  const year = parseInt(digits.substring(4, 8), 10);

  // Проверяем корректность даты
  const testDate = new Date(year, month, day);
  if (
    testDate.getFullYear() !== year ||
    testDate.getMonth() !== month ||
    testDate.getDate() !== day
  ) {
    return null;
  }

  return testDate;
}


  // Инициализация при загрузке
  renderCalendar(currentDate.getFullYear(), currentDate.getMonth());
  
}



// Функция валидации даты рождения (пример)
function validateBirthDate() {
  if (!birthDateInput) return;

  const value = birthDateInput.value;
  const regex = /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.(19|20)\d{2}$/;

  if (!regex.test(value)) {
    birthDateInput.style.borderColor = 'red';
  } else {
    birthDateInput.style.borderColor = '';
  }
}

// Инициализируем календарь
initializeCalendar();











function validateBirthDate() {
  const birthDateInput = document.getElementById('birthDate');
  const birthDateError = document.getElementById('birthDateError');
  const value = birthDateInput?.value.trim();

  if (!birthDateInput || !birthDateError) return false;

  birthDateError.textContent = '';
  birthDateError.style.display = 'none';

  // Проверка на пустое поле
  if (!value) {
    birthDateError.textContent = 'Поле обязательно для заполнения';
    birthDateError.style.display = 'block';
    return false;
  }

  // Проверяем формат дд.мм.гггг
  const datePattern = /^(\d{2})\.(\d{2})\.(\d{4})$/;
  const match = value.match(datePattern);

  if (!match) {
    birthDateError.textContent = 'Введите дату в формате дд.мм.гггг';
    birthDateError.style.display = 'block';
    return false;
  }

  const day = parseInt(match[1], 10);
  const month = parseInt(match[2], 10) - 1; // Месяц в Date() от 0 до 11
  const year = parseInt(match[3], 10);

  // Проверка корректности диапазона значений
  if (day < 1 || day > 31) {
    birthDateError.textContent = 'День должен быть от 01 до 31';
    birthDateError.style.display = 'block';
    return false;
  }

  if (month < 0 || month > 11) {
    birthDateError.textContent = 'Месяц должен быть от 01 до 12';
    birthDateError.style.display = 'block';
    return false;
  }

  if (year < 1900 || year > new Date().getFullYear()) {
    birthDateError.textContent = 'Год должен быть от 1900 до текущего года';
    birthDateError.style.display = 'block';
    return false;
  }

  // Создаём дату и проверяем её корректность (учитывает разное количество дней в месяцах)
  const testDate = new Date(year, month, day);
  if (
    testDate.getFullYear() !== year ||
    testDate.getMonth() !== month ||
    testDate.getDate() !== day
  ) {
    birthDateError.textContent = 'Некорректная дата';
    birthDateError.style.display = 'block';
    return false;
  }

  // Проверка возраста: не младше 13 лет и не старше 120 лет
  const today = new Date();
  const minDate = new Date(today.getFullYear() - 120, today.getMonth(), today.getDate());
  const maxDate = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());

  const inputDate = new Date(year, month, day);

  if (inputDate > maxDate) {
    birthDateError.textContent = 'Возраст должен быть не менее 13 лет';
    birthDateError.style.display = 'block';
    return false;
  }

  if (inputDate < minDate) {
    birthDateError.textContent = 'Возраст не может превышать 120 лет';
    birthDateError.style.display = 'block';
    return false;
  }

  // Автоматическое форматирование с ведущими нулями
  const formattedDate = `${String(day).padStart(2, '0')}.${String(month + 1).padStart(2, '0')}.${year}`;
  if (birthDateInput.value !== formattedDate) {
    birthDateInput.value = formattedDate;
  }

  return true; // Все проверки пройдены
}




  // Валидация телефона
  function validatePhone() {
    const phoneInput = document.getElementById('phone');
    const phoneError = document.getElementById('phoneError');
    const phoneValue = phoneInput?.value.replace(/\D/g, '');

    if (!phoneInput || !phoneError) return false;

    // Очищаем предыдущую ошибку
    phoneError.textContent = '';
    phoneError.style.display = 'none';

    if (!phoneValue) {
      phoneError.textContent = 'Поле обязательно для заполнения';
      phoneError.style.display = 'block';
      return false;
    }

    // Проверяем, что номер начинается с 7 и имеет 10 цифр после +7
    const phonePattern = /^7\d{10}$/;
    if (!phonePattern.test(phoneValue)) {
      phoneError.textContent = 'Введите корректный номер (+7 XXX XXX-XX-XX)';
      phoneError.style.display = 'block';
      return false;
    }

    return true;
  }

  // Валидация email
  function validateEmail() {
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const emailValue = emailInput?.value.trim();

    if (!emailInput || !emailError) return false;

    // Очищаем предыдущую ошибку
    emailError.textContent = '';
    emailError.style.display = 'none';

    if (!emailValue) {
      emailError.textContent = 'Поле обязательно для заполнения';
      emailError.style.display = 'block';
      return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailValue)) {
      emailError.textContent = 'Некорректный email';
      emailError.style.display = 'block';
      return false;
    }

    return true;
  }
  

    // Добавляем функцию очистки ошибок
  function clearAllErrors() {
    document.querySelectorAll('.error-message').forEach(el => {
      el.textContent = '';
      el.style.display = 'none';
    });
  }

  

  // Возвращаем все функции, включая clearAllErrors
 return {
    validateFullName,           // ← новая функция для submit
    validateFullNameOnBlur,     // ← старая функция для blur
    validateBirthDate,
    validatePhone,
    validateEmail,
    clearAllErrors
  };


}


// _________BACKEND: регистрация без пароля_________

const API_URL = 'http://localhost:3000';

function initializeDirectVerification() {
  const form = document.getElementById('registrationForm');
  const registrationModal = document.getElementById('registration-modal');
  const verificationCodeModal = document.getElementById('emailVerificationModal');
  const confirmationEmailEl = document.getElementById('confirmationEmail');
  const resendCodeButton = document.getElementById('resendCode');
  const codeInput = document.getElementById('verificationCodeInput');
  const submitCodeButton = document.getElementById('submitVerificationCode');
  const codeError = document.getElementById('codeError');

   // ЗАЩИТА ОТ ПОВТОРНОЙ ИНИЦИАЛИЗАЦИИ:
  // если обработчики уже навешены — выходим
  if (form.dataset.regBound === '1') return;
  form.dataset.regBound = '1';

  const validators = setupValidation();

  if (!form) {
    console.error('❌ [FRONT] Форма registrationForm не найдена!');
    return;
  }
  console.log('✅ [FRONT] initializeDirectVerification запущена');

  function showCodeError(message) {
    if (!codeError) return;
    codeError.textContent = message;
    codeError.style.display = 'block';
  }

  function hideCodeError() {
    if (!codeError) return;
    codeError.textContent = '';
    codeError.style.display = 'none';
  }

  // ─── ШАГ 1. Сабмит формы → валидация → запрос кода ───
    // ─── ШАГ 1. Сабмит формы → валидация → запрос кода ───
  let isSending = false; // защита от двойной отправки
  const registerBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    if (isSending) return; // запрос уже в полёте — игнорируем повторный
    isSending = true;
    if (registerBtn) registerBtn.disabled = true;

    validators.clearAllErrors();

    let isValid = true;
    if (!validators.validateFullName()) isValid = false;
    if (!validators.validatePhone()) isValid = false;
    if (!validators.validateEmail()) isValid = false;
    if (!validators.validateBirthDate()) isValid = false;

    if (!isValid) {
      isSending = false;
      if (registerBtn) registerBtn.disabled = false;
      return;
    }

    const email = document.getElementById('email').value.trim();

    try {
      const response = await fetch(`${API_URL}/send-verification-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const result = await response.json();

      if (response.ok) {
        if (confirmationEmailEl) confirmationEmailEl.textContent = email;
        if (registrationModal) registrationModal.style.display = 'none';
        if (verificationCodeModal) {
          verificationCodeModal.style.display = 'block';
          document.body.style.overflow = 'hidden';
          if (codeInput) codeInput.focus();
        }
        if (resendCodeButton) startResendTimer(resendCodeButton);
      } else {
        const emailError = document.getElementById('emailError');
        if (emailError) {
          emailError.textContent = result.error || 'Ошибка отправки кода';
          emailError.style.display = 'block';
        }
      }
    } catch (err) {
      console.error('❌ [FRONT] Ошибка сети при отправке кода:', err);
      alert('Не удалось связаться с сервером. Запущен ли server.js на порту 3000?');
    } finally {
      isSending = false;
      if (registerBtn) registerBtn.disabled = false;
    }
  });


  // ─── ШАГ 2. Кнопка «Подтвердить» → проверка кода → регистрация ───
     // ─── ШАГ 2. Кнопка «Подтвердить» → проверка кода → регистрация ───
  if (submitCodeButton && codeInput && !submitCodeButton.dataset.codeBound) {
    submitCodeButton.dataset.codeBound = '1';
    submitCodeButton.addEventListener('click', async function () {
      if (this.dataset.busy === '1') return;   // ← ДОБАВЛЕНО: защита от двойного клика
      this.dataset.busy = '1';                 // ← ДОБАВЛЕНО: ставим флаг «занято»

      const code = codeInput.value.trim();
      const email = document.getElementById('email').value.trim();

      hideCodeError();

      if (!code || code.length !== 6) {
        showCodeError('Введите 6-значный код из письма');
        this.dataset.busy = '0';               // ← ДОБАВЛЕНО: снимаем флаг при выходе
        return;
      }

      try {
        const response = await fetch(`${API_URL}/verify-code`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, code }),
        });
        const result = await response.json();

        if (!response.ok) {
          showCodeError(result.error || 'Неверный код');
          return;
        }

        // Код верный — регистрируем пользователя в PostgreSQL
        await registerUser(email);
      } catch (err) {
        console.error('❌ [FRONT] Ошибка сети при проверке кода:', err);
        showCodeError('Ошибка соединения с сервером');
      } finally {
        this.dataset.busy = '0';               // ← ДОБАВЛЕНО: снимаем флаг всегда
      }
    });
  }


  // ─── ШАГ 3. Запись в PostgreSQL (без пароля) ───
  async function registerUser(email) {
    const birthValue = document.getElementById('birthDate')?.value.trim() || '';

    // Превращаем "01.01.1990" в "1990-01-01" для PostgreSQL
    let birthDate = birthValue;
    const match = birthValue.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
    if (match) {
      birthDate = `${match[3]}-${match[2]}-${match[1]}`;
    }

    const registerData = {
      fullName: document.getElementById('fullName')?.value.trim() || '',
      phone: document.getElementById('phone')?.value.trim() || '',
      email,
      birthDate,
    };

    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerData),
      });
      const result = await response.json();

      if (response.ok) {
        // Успех: закрываем окно кода, чистим форму
        if (verificationCodeModal) verificationCodeModal.style.display = 'none';
        if (registrationModal) registrationModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        form.reset();
        hideCodeError();
        alert('Регистрация успешно завершена!');
      } else {
        showCodeError(result.error || 'Ошибка регистрации');
      }
    } catch (err) {
      console.error('❌ [FRONT] Ошибка сети при регистрации:', err);
      showCodeError('Ошибка соединения с сервером');
    }
  }

  // ─── ШАГ 4. Кнопка «Отправить код повторно» ───
  if (resendCodeButton) {
    resendCodeButton.addEventListener('click', async function () {
      const email = document.getElementById('email')?.value.trim();
      if (!email) return;

      this.disabled = true;
      this.textContent = 'Отправка...';

      try {
        const response = await fetch(`${API_URL}/send-verification-code`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });
        const result = await response.json();

        if (response.ok) {
          startResendTimer(this);
        } else {
          alert(result.error || 'Ошибка отправки кода');
          this.disabled = false;
          this.textContent = 'Отправить код повторно';
        }
      } catch (err) {
        console.error('❌ [FRONT] Ошибка сети:', err);
        alert('Не удалось отправить код');
        this.disabled = false;
        this.textContent = 'Отправить код повторно';
      }
    });
  }

  // ─── ШАГ 5. Закрытие окна кода крестиком ───
  const closeBtn = verificationCodeModal?.querySelector('.modal-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      if (verificationCodeModal) verificationCodeModal.style.display = 'none';
      if (registrationModal) registrationModal.style.display = 'block';
      document.body.style.overflow = 'hidden';
      if (codeInput) codeInput.value = '';
      hideCodeError();
    });
  }
}

// Таймер повторной отправки
function startResendTimer(button) {
  button.disabled = true;
  let countdown = 60;
  button.textContent = `Отправить код повторно (${countdown}с)`;

  const timer = setInterval(() => {
    countdown--;
    if (countdown <= 0) {
      clearInterval(timer);
      button.disabled = false;
      button.textContent = 'Отправить код повторно';
    } else {
      button.textContent = `Отправить код повторно (${countdown}с)`;
    }
  }, 1000);
}

// =========================================================
// ЗАПУСК ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
// =========================================================

document.addEventListener('DOMContentLoaded', function () {
  initializeRegistrationModal();
  initializeDirectVerification();
  console.log('Система регистрации и подтверждения загружена');
});























