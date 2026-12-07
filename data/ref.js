const SENIOR_DOCTORS_HTML = `
  <div class="doc-banner">Список дежурных старших врачей информационно-оперативного отдела ССМП г. Алматы</div>
  <ol class="doc-list">
    <li><span class="doc-num">1</span><span>Абдуллаева Динара Амангельдиевна</span></li>
    <li><span class="doc-num">2</span><span>Асанова Акмарал Сайрамбековна</span></li>
    <li><span class="doc-num">3</span><span>Бадуанова Алма Курманбековна</span></li>
    <li><span class="doc-num">4</span><span>Бултрикова Гулнара Жубатхановна</span></li>
    <li><span class="doc-num">5</span><span>Восканов Вадим Робертович</span></li>
    <li><span class="doc-num">6</span><span>Елеусиз Манарбек Елеусизович</span></li>
    <li><span class="doc-num">7</span><span>Ендевицкая Мария Анатольевна</span></li>
    <li><span class="doc-num">8</span><span>Ерманова Айгул Мейрамовна</span></li>
    <li><span class="doc-num">9</span><span>Есемуратова Гулбахор Дошмуратовна</span></li>
    <li><span class="doc-num">10</span><span>Кайынбаева Шаригул Турсынгожаевна</span></li>
    <li><span class="doc-num">11</span><span>Левцова Наталья Евгеньевна</span></li>
    <li><span class="doc-num">12</span><span>Мамырханова Айгул Ауелжановна</span></li>
    <li><span class="doc-num">13</span><span>Мухтарова Зухра Максимовна</span></li>
    <li><span class="doc-num">14</span><span>Набидинова Саяра Амерденовна</span></li>
    <li><span class="doc-num">15</span><span>Шакирова Алия Сырымовна</span></li>
    <li><span class="doc-num">16</span><span>Нургожаева Ажар Муратовна</span></li>
  </ol>
`;

window.SECTIONS.kk.ref = {
  name: "Анықтамалық",
  short: "Анықтамалық",
  icon: "📖",
  color: "var(--ref)",
  note: "Аға дәрігерлер тізімі, МКБ-10 кодтары және стационарлар.",
  items: [
    {
      icon: "👨‍⚕️",
      title: "Аға дәрігерлер байланысы",
      sub: "Алматы қ. ЖМЖС ақпараттық-жедел бөлімі",
      text: SENIOR_DOCTORS_HTML
    },
    {
      icon: "🏥",
      title: "Алматы стационарлары",
      sub: "Мекенжайлары мен бейіндері",
      text: "<p>Қалалық клиникалық ауруханалар тізімі.</p>"
    }
  ]
};

window.SECTIONS.ru.ref = {
  name: "Справочник",
  short: "Справочник",
  icon: "📖",
  color: "var(--ref)",
  note: "Список старших врачей, коды МКБ-10 и адреса стационаров.",
  items: [
    {
      icon: "👨‍⚕️",
      title: "Контакты старших врачей",
      sub: "Информационно-оперативный отдел ССМП г. Алматы",
      text: SENIOR_DOCTORS_HTML
    },
    {
      icon: "🏥",
      title: "Стационары г. Алматы",
      sub: "Адреса и профили",
      text: "<p>Список городских клинических больниц и приёмных покоев.</p>"
    }
  ]
};
