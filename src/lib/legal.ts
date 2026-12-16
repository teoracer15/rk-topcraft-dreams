import type { Lang } from "./locales";

export const documents = ["notice", "privacy", "cookies"] as const;
export type LegalDocument = (typeof documents)[number];
export function isDocument(value: string): value is LegalDocument {
  return documents.some((key) => key === value);
}

type LegalCopy = {
  home: string;
  identity: string;
  short: string;
  titles: Record<LegalDocument, string>;
  sections: Record<LegalDocument, [string, string][]>;
};

export const legal: Record<Lang, LegalCopy> = {
  en: {
    home: "Home",
    identity: "Website operator and data controller",
    short:
      "RK TOPCRAFT S.L. uses your details to respond and take the steps you request before a contract, or to answer general questions in our legitimate interest. Hosting and email providers support us. You can request access, correction or deletion and exercise other rights.",
    titles: { notice: "Legal notice", privacy: "Privacy policy", cookies: "Cookies and storage" },
    sections: {
      notice: [
        [
          "Using this site",
          "We present construction services and residential projects on the Costa del Sol. Sending an enquiry does not reserve a home or conclude a contract. You retain your statutory consumer rights, including those concerning advertised features.",
        ],
        [
          "Images and plans",
          "Renders illustrate the proposed design. Site photographs show a stage of the work and some have been retouched. Please check the specifications and plans for the particular property. Rights to text, plans and images remain with their respective owners. Reuse requires permission unless permitted by law.",
        ],
        [
          "Consumer complaints",
          "You can obtain Andalucía’s official complaint form from Consumo Responde. Send it to the postal or email address above and keep proof of receipt.",
        ],
      ],
      privacy: [
        [
          "Optional website analytics",
          "If you accept, we use Google Analytics 4 (Google Ireland Limited) to understand which pages and projects visitors use and how often they contact us. We rely on your consent under GDPR Art. 6(1)(a). Google processes cookie identifiers, device, approximate location, page, language, brochure and contact clicks, and whether an enquiry was saved. We exclude form contents. You can refuse without losing any features or withdraw via Cookie settings in the footer. The international transfer information below also applies to analytics.",
        ],
        [
          "What we collect",
          "We ask for your name, email and project type to process the form. The message is optional. Please leave out sensitive data. Without the required details we cannot process the form. You can also call or email us. We receive whatever you choose to share in correspondence.",
        ],
        [
          "Why we process it",
          "We arrange estimates, visits and other steps you request before a contract under GDPR Art. 6(1)(b). We have a legitimate interest in answering general enquiries and protecting the site from misuse under Art. 6(1)(f). Our hosting providers may process IP address, browser, requested page and time for security and operation. We keep legally required records under Art. 6(1)(c).",
        ],
        [
          "Who receives data",
          "Our authorised team handles requests using Lovable Cloud and Supabase for hosting and storage, and Google Gmail for email. We share information with public authorities when legally required. WhatsApp is optional. Following its link opens an external service subject to its own privacy policy.",
        ],
        [
          "Transfers outside the EEA",
          "Providers may process data outside the European Economic Area. Where required we rely on an applicable EU adequacy decision or appropriate safeguards such as the European Commission’s standard contractual clauses and any necessary additional measures. Contact us for details and a copy of the safeguards.",
        ],
        [
          "Retention",
          "We use enquiry records while handling your request. Contract records are retained for the relationship and statutory retention periods. Technical logs are kept only as needed for operations and security. Where required we restrict access to records for applicable liability periods and erase them afterwards.",
        ],
        [
          "Your rights",
          "Email or write to us above to request access, correction, erasure, restriction or portability where applicable. You may object to processing based on legitimate interests and withdraw any consent without affecting prior lawful processing. We do not use enquiries for marketing, profiling or automated decisions. You may complain to Spain’s AEPD or your local supervisory authority.",
        ],
      ],
      cookies: [
        [
          "Browsing the site",
          "The site uses the page address for your language and keeps gallery choices in memory. Fonts load from this site.",
        ],
        [
          "Cookie settings",
          "We use local storage (rk-consent-v1) to remember your choice for 180 days. If you accept, Google Analytics uses _ga to distinguish visitors and _ga_JH7835G5Y5 for sessions, each configured for up to 180 days. Use Cookie settings in the footer to reject analytics and remove those cookies at any time. We do not use advertising cookies.",
        ],
        [
          "Technical storage",
          "Hosting and form services may use strictly necessary technical storage for security or connections. You can review or remove site data in your browser settings. Blocking essential storage may affect the form.",
        ],
        [
          "External links",
          "WhatsApp opens only when you follow its link. External services apply their own cookie policies. We will request consent before enabling optional cookies and allow you to withdraw it.",
        ],
      ],
    },
  },
  es: {
    home: "Inicio",
    identity: "Titular del sitio y responsable del tratamiento",
    short:
      "RK TOPCRAFT S.L. utiliza tus datos para atender tu solicitud y adoptar medidas precontractuales a petición tuya o, por interés legítimo, responder a consultas generales. Utilizamos proveedores de alojamiento y correo. Puedes ejercer los derechos de acceso, rectificación y supresión, entre otros.",
    titles: {
      notice: "Aviso legal",
      privacy: "Política de privacidad",
      cookies: "Política de cookies",
    },
    sections: {
      notice: [
        [
          "Uso del sitio",
          "Presentamos servicios de construcción y proyectos residenciales en la Costa del Sol. Enviar una consulta no supone reservar una vivienda ni celebrar un contrato. Se mantienen los derechos legales de las personas consumidoras, incluidos los relativos a las características publicitadas.",
        ],
        [
          "Imágenes y planos",
          "Las infografías ilustran el diseño previsto. Las fotografías de obra muestran una fase de ejecución y algunas se han retocado. Consulta la memoria de calidades y los planos de la vivienda concreta. Los derechos sobre los textos, planos e imágenes pertenecen a sus titulares. Su reutilización requiere autorización salvo en los supuestos permitidos por ley.",
        ],
        [
          "Quejas y reclamaciones",
          "Puedes obtener la hoja oficial de quejas y reclamaciones de Andalucía en Consumo Responde. Puedes presentarla en nuestra dirección postal o electrónica indicada arriba. Conserva el justificante de recepción.",
        ],
      ],
      privacy: [
        [
          "Analítica web opcional",
          "Si aceptas, usamos Google Analytics 4 (Google Ireland Limited) para saber qué páginas y proyectos se visitan y con qué frecuencia recibimos consultas. La base jurídica es tu consentimiento conforme al art. 6.1.a del RGPD. Google trata identificadores de cookies, dispositivo, ubicación aproximada, página, idioma, clics en folletos y opciones de contacto, y si la consulta se ha guardado. Excluimos el contenido del formulario. Puedes rechazarlo sin perder funciones o retirar tu consentimiento en Configurar cookies al pie de página. La información sobre transferencias internacionales también se aplica a la analítica.",
        ],
        [
          "Datos que recogemos",
          "Para tramitar el formulario necesitamos tu nombre, correo electrónico y tipo de proyecto. El mensaje es opcional. Evita incluir datos sensibles. Sin los datos obligatorios no podemos gestionar el formulario. También puedes llamarnos o escribirnos. Recibimos la información que decidas compartir en tus comunicaciones.",
        ],
        [
          "Fines y bases jurídicas",
          "Gestionamos presupuestos, visitas y otras medidas precontractuales a petición tuya conforme al art. 6.1.b del RGPD. Nuestro interés legítimo en responder a consultas generales y proteger el sitio frente a abusos se basa en el art. 6.1.f. Los proveedores de alojamiento pueden tratar la IP, el navegador, la página solicitada y la hora para el funcionamiento y la seguridad del sitio. Conservamos los documentos legalmente exigidos conforme al art. 6.1.c.",
        ],
        [
          "Destinatarios",
          "El equipo autorizado gestiona las solicitudes mediante Lovable Cloud y Supabase para el alojamiento y almacenamiento, y Google Gmail para el correo. Facilitamos datos a las autoridades cuando la ley lo exige. WhatsApp es opcional. Su enlace abre un servicio externo sujeto a su propia política de privacidad.",
        ],
        [
          "Transferencias fuera del EEE",
          "Los proveedores pueden tratar datos fuera del Espacio Económico Europeo. Cuando procede, aplicamos una decisión de adecuación de la UE o garantías adecuadas como las cláusulas contractuales tipo de la Comisión Europea y las medidas adicionales necesarias. Puedes solicitarnos información y una copia de las garantías.",
        ],
        [
          "Conservación",
          "Tratamos las consultas mientras gestionamos tu solicitud. Los documentos contractuales se conservan durante la relación y los plazos legales. Los registros técnicos se mantienen durante el tiempo necesario para el funcionamiento y la seguridad. Cuando corresponde, bloqueamos los datos durante los plazos de prescripción de responsabilidades y después los destruimos.",
        ],
        [
          "Tus derechos",
          "Puedes solicitar acceso, rectificación, supresión, limitación del tratamiento y, cuando proceda, portabilidad por correo postal o electrónico a las direcciones indicadas. Puedes oponerte al tratamiento por interés legítimo y retirar el consentimiento sin afectar a la licitud del tratamiento anterior. No usamos las consultas para publicidad, elaboración de perfiles ni decisiones automatizadas. Puedes reclamar ante la Agencia Española de Protección de Datos (AEPD) o tu autoridad de control.",
        ],
      ],
      cookies: [
        [
          "Navegación",
          "El idioma depende de la dirección de la página y la selección de la galería se guarda en memoria. Las fuentes se cargan desde este sitio.",
        ],
        [
          "Configurar cookies",
          "El almacenamiento local (rk-consent-v1) recuerda tu elección durante 180 días. Si aceptas, Google Analytics usa _ga para distinguir visitantes y _ga_JH7835G5Y5 para las sesiones, ambas configuradas para un máximo de 180 días. Puedes rechazar la analítica y eliminar esas cookies en cualquier momento en Configurar cookies al pie de página. No usamos cookies publicitarias.",
        ],
        [
          "Almacenamiento técnico",
          "Los servicios de alojamiento y formularios pueden usar almacenamiento técnico estrictamente necesario para la seguridad o la conexión. Puedes consultar y eliminar los datos del sitio en la configuración del navegador. Bloquear el almacenamiento esencial puede afectar al formulario.",
        ],
        [
          "Enlaces externos",
          "WhatsApp solo se abre si sigues su enlace. Los servicios externos aplican sus propias políticas de cookies. Antes de activar cookies opcionales pediremos tu consentimiento y podrás retirarlo.",
        ],
      ],
    },
  },
  de: {
    home: "Startseite",
    identity: "Betreiber und Verantwortlicher",
    short:
      "RK TOPCRAFT S.L. bearbeitet Ihre Anfrage zur Durchführung vorvertraglicher Maßnahmen auf Ihren Wunsch oder beantwortet allgemeine Fragen aufgrund berechtigter Interessen. Hosting- und E-Mail-Dienstleister unterstützen uns. Sie haben unter anderem Rechte auf Auskunft, Berichtigung und Löschung.",
    titles: {
      notice: "Impressum",
      privacy: "Datenschutzerklärung",
      cookies: "Cookies und Speicher",
    },
    sections: {
      notice: [
        [
          "Nutzung der Website",
          "Wir stellen Bauleistungen und Wohnprojekte an der Costa del Sol vor. Eine Anfrage ist weder eine Reservierung noch ein Vertragsschluss. Ihre gesetzlichen Verbraucherrechte einschließlich der Rechte in Bezug auf beworbene Eigenschaften bleiben bestehen.",
        ],
        [
          "Bilder und Pläne",
          "Visualisierungen zeigen den geplanten Entwurf. Baustellenfotos zeigen einen Bauabschnitt und wurden teilweise retuschiert. Prüfen Sie die Baubeschreibung und die Pläne der jeweiligen Immobilie. Die Rechte an Texten, Plänen und Bildern liegen bei den jeweiligen Rechteinhabern. Eine Weiterverwendung erfordert ihre Erlaubnis, soweit sie nicht gesetzlich gestattet ist.",
        ],
        [
          "Beschwerden",
          "Das amtliche Beschwerdeformular für Andalusien erhalten Sie bei Consumo Responde. Senden Sie es an die obige Post- oder E-Mail-Adresse und bewahren Sie den Empfangsnachweis auf.",
        ],
      ],
      privacy: [
        [
          "Optionale Webanalyse",
          "Mit Ihrer Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO nutzen wir Google Analytics 4 (Google Ireland Limited), um Seiten- und Projektaufrufe und die Häufigkeit von Anfragen auszuwerten. Google verarbeitet Cookie-Kennungen, Gerät, ungefähren Standort, Seite, Sprache, Klicks auf Broschüren und Kontaktoptionen sowie die erfolgreiche Speicherung einer Anfrage. Formularinhalte sind ausgeschlossen. Sie können ohne Funktionseinschränkungen ablehnen und Ihre Einwilligung über die Cookie-Einstellungen in der Fußzeile widerrufen. Die Hinweise zu internationalen Übermittlungen gelten auch für die Webanalyse.",
        ],
        [
          "Ihre Angaben",
          "Das Formular erfordert Name, E-Mail-Adresse und Projektart. Eine Nachricht ist freiwillig. Bitte geben Sie keine sensiblen Daten an. Ohne die Pflichtangaben können wir das Formular nicht verarbeiten. Sie können auch anrufen oder uns schreiben. Wir erhalten die von Ihnen mitgeteilten Informationen.",
        ],
        [
          "Zwecke und Rechtsgrundlagen",
          "Für Angebote, Besichtigungen und andere vorvertragliche Maßnahmen auf Ihren Wunsch gilt Art. 6 Abs. 1 lit. b DSGVO. Allgemeine Anfragen beantworten wir aus berechtigtem Interesse. Ein weiteres berechtigtes Interesse ist der Schutz der Website vor Missbrauch gemäß Art. 6 Abs. 1 lit. f. Hosting-Anbieter können für Betrieb und Sicherheit IP-Adresse, Browser, angeforderte Seite und Uhrzeit verarbeiten. Gesetzliche Aufbewahrungspflichten erfüllen wir nach Art. 6 Abs. 1 lit. c.",
        ],
        [
          "Empfänger",
          "Unser befugtes Team nutzt Lovable Cloud und Supabase für Hosting und Speicherung sowie Google Gmail für E-Mails. Gesetzlich erforderliche Daten geben wir an Behörden weiter. WhatsApp ist freiwillig. Der Link öffnet einen externen Dienst mit eigener Datenschutzerklärung.",
        ],
        [
          "Übermittlung außerhalb des EWR",
          "Anbieter können Daten außerhalb des Europäischen Wirtschaftsraums verarbeiten. Soweit erforderlich stützen wir uns auf einen einschlägigen Angemessenheitsbeschluss der EU oder geeignete Garantien wie die Standardvertragsklauseln der Europäischen Kommission und notwendige ergänzende Maßnahmen. Informationen und eine Kopie der Garantien erhalten Sie auf Anfrage.",
        ],
        [
          "Speicherdauer",
          "Wir bearbeiten Anfragedaten bis zur Klärung Ihres Anliegens. Vertragsunterlagen bleiben für die Geschäftsbeziehung und die gesetzlichen Aufbewahrungsfristen gespeichert. Technische Protokolle speichern wir nur so lange, wie für Betrieb und Sicherheit nötig. Soweit erforderlich sperren wir Daten bis zum Ablauf der Verjährungsfristen und löschen sie anschließend.",
        ],
        [
          "Ihre Rechte",
          "Fordern Sie per Post oder E-Mail Auskunft, Berichtigung, Löschung, Einschränkung oder gegebenenfalls Datenübertragbarkeit an. Sie können einer Verarbeitung aus berechtigten Interessen widersprechen und Einwilligungen mit Wirkung für die Zukunft widerrufen. Wir verwenden Anfragen weder für Werbung noch für Profiling oder automatisierte Entscheidungen. Beschwerden sind bei der spanischen AEPD oder Ihrer Aufsichtsbehörde möglich.",
        ],
      ],
      cookies: [
        [
          "Beim Besuch",
          "Die Seitenadresse bestimmt die Sprache. Die Bildauswahl bleibt im Arbeitsspeicher. Schriftarten werden lokal geladen.",
        ],
        [
          "Cookie-Einstellungen",
          "Wir speichern Ihre Wahl 180 Tage im lokalen Speicher (rk-consent-v1). Bei Zustimmung verwendet Google Analytics _ga zur Unterscheidung von Besuchern und _ga_JH7835G5Y5 für Sitzungen. Beide Cookies sind auf höchstens 180 Tage eingestellt. In den Cookie-Einstellungen in der Fußzeile können Sie die Analyse jederzeit ablehnen und diese Cookies löschen. Wir verwenden keine Werbe-Cookies.",
        ],
        [
          "Technischer Speicher",
          "Hosting- und Formulardienste können unbedingt erforderlichen Speicher für Sicherheit oder Verbindungen verwenden. In den Browsereinstellungen können Sie Websitedaten prüfen und löschen. Eine Sperre kann das Formular beeinträchtigen.",
        ],
        [
          "Externe Links",
          "WhatsApp öffnet sich erst über den Link. Für externe Dienste gelten deren Cookie-Regeln. Vor dem Einsatz optionaler Cookies holen wir Ihre Einwilligung ein. Sie können sie widerrufen.",
        ],
      ],
    },
  },
  ru: {
    home: "Главная",
    identity: "Владелец сайта и оператор персональных данных",
    short:
      "RK TOPCRAFT S.L. обрабатывает ваши данные для подготовки договора по вашей просьбе или в силу законного интереса отвечать на общие вопросы. Мы используем услуги хостинга и электронной почты. Вы можете запросить доступ, исправление или удаление данных и воспользоваться другими правами.",
    titles: {
      notice: "Правовая информация",
      privacy: "Политика конфиденциальности",
      cookies: "Файлы cookie и хранение данных",
    },
    sections: {
      notice: [
        [
          "Использование сайта",
          "Здесь представлены строительные услуги и жилые проекты на Коста-дель-Соль. Отправка запроса не означает бронирования дома или заключения договора. Ваши права потребителя сохраняются, включая права в отношении заявленных в рекламе характеристик.",
        ],
        [
          "Изображения и планы",
          "Визуализации показывают проектный замысел. Фотографии отражают отдельные этапы работ. Некоторые снимки отретушированы. Уточняйте характеристики и планы конкретного дома. Права на тексты, планы и изображения принадлежат их правообладателям. Для повторного использования нужно разрешение, кроме случаев, предусмотренных законом.",
        ],
        [
          "Жалобы",
          "Официальный бланк жалобы для Андалусии можно получить через Consumo Responde. Направьте его по указанному выше почтовому или электронному адресу и сохраните подтверждение получения.",
        ],
      ],
      privacy: [
        [
          "Аналитика по выбору",
          "С вашего согласия по ст. 6(1)(a) GDPR мы используем Google Analytics 4 (Google Ireland Limited), чтобы оценить посещаемость страниц и проектов и частоту обращений. Google обрабатывает идентификаторы cookie, сведения об устройстве, примерное местоположение, страницу, язык, нажатия на ссылки брошюр и способы связи, а также факт сохранения заявки. Содержимое формы не передаётся в систему аналитики. Отказ не ограничит функции сайта. Отозвать согласие можно в разделе «Настройки cookie» внизу страницы. Сведения о международной передаче данных также относятся к аналитике.",
        ],
        [
          "Какие данные мы получаем",
          "Для отправки формы нужны имя, адрес электронной почты и тип проекта. Сообщение необязательно. Не указывайте конфиденциальные данные. Без обязательных полей мы не сможем обработать форму. Также можно позвонить или написать нам. Мы получаем сведения, которые вы решите сообщить.",
        ],
        [
          "Цели и правовые основания",
          "Готовим сметы, организуем просмотры и выполняем другие преддоговорные действия по вашей просьбе согласно ст. 6(1)(b) GDPR. Ответы на общие вопросы и защита сайта от злоупотреблений отвечают нашим законным интересам по ст. 6(1)(f). Для работы и защиты сайта провайдеры могут обрабатывать IP-адрес, сведения о браузере, адрес страницы и время запроса. Обязательные документы храним согласно ст. 6(1)(c).",
        ],
        [
          "Получатели",
          "Уполномоченные сотрудники используют Lovable Cloud и Supabase для хостинга и хранения данных, Google Gmail для почты. Передаём данные госорганам, если того требует закон. Использовать WhatsApp необязательно. Ссылка открывает внешний сервис со своей политикой конфиденциальности.",
        ],
        [
          "Передача за пределы ЕЭЗ",
          "Поставщики услуг могут обрабатывать данные за пределами Европейской экономической зоны. При необходимости мы опираемся на применимое решение ЕС о достаточности защиты или на соответствующие гарантии, включая стандартные договорные условия Еврокомиссии и необходимые дополнительные меры. У нас можно запросить подробности и копию гарантий.",
        ],
        [
          "Срок хранения",
          "Данные запроса обрабатываются до решения вопроса. Договорные документы храним в течение срока отношений и установленных законом сроков. Технические журналы сохраняются на время, необходимое для работы и защиты сайта. Если требуется, блокируем данные на срок исковой давности, затем удаляем их.",
        ],
        [
          "Ваши права",
          "По почте или электронной почте можно запросить доступ, исправление, удаление, ограничение обработки и, где применимо, перенос данных. Вы можете возражать против обработки на основании законного интереса и отозвать согласие без ущерба для законности предыдущей обработки. Мы не используем запросы для рекламы, профилирования или автоматических решений. Жалобу можно подать в испанское агентство AEPD или местный надзорный орган.",
        ],
      ],
      cookies: [
        [
          "Просмотр сайта",
          "Язык определяется адресом страницы. Выбор изображения хранится в оперативной памяти. Шрифты загружаются с этого сайта.",
        ],
        [
          "Настройки cookie",
          "Локальное хранилище (rk-consent-v1) запоминает ваш выбор на 180 дней. С вашего согласия Google Analytics использует _ga для различения посетителей и _ga_JH7835G5Y5 для сеансов. Срок действия каждого cookie настроен максимум на 180 дней. В разделе «Настройки cookie» внизу страницы можно в любое время отказаться от аналитики и удалить эти cookie. Мы не используем рекламные cookie.",
        ],
        [
          "Техническое хранение",
          "Службы хостинга и форм могут использовать только необходимое для защиты и соединения техническое хранилище. Просмотреть или удалить данные сайта можно в настройках браузера. Блокировка необходимого хранилища может повлиять на работу формы.",
        ],
        [
          "Внешние ссылки",
          "WhatsApp открывается только по ссылке. У внешних сервисов действуют свои правила использования cookie. Прежде чем включить необязательные cookie, мы запросим согласие. Вы сможете его отозвать.",
        ],
      ],
    },
  },
};
