const groups = [
  {
    id: "perceivable",
    title: "Vnímatelnost",
    items: [
      {
        id: "alt",
        title: "Obrázky mají textovou alternativu",
        detail: "Obsahový obrázek má výstižný alt. Dekorativní obrázek má prázdný alt."
      },
      {
        id: "contrast",
        title: "Text má dostatečný kontrast",
        detail: "Běžný text alespoň 4,5:1, velký text alespoň 3:1 vůči pozadí."
      },
      {
        id: "color",
        title: "Význam není jen v barvě",
        detail: "Chyba, stav nebo odkaz jdou poznat i bez rozlišení barvy."
      },
      {
        id: "captions",
        title: "Video má titulky",
        detail: "Mluvené slovo ve videu je k dispozici jako titulky."
      }
    ]
  },
  {
    id: "operable",
    title: "Ovladatelnost",
    items: [
      {
        id: "keyboard",
        title: "Vše jde ovládat z klávesnice",
        detail: "Odkazy, tlačítka a formuláře se dají použít bez myši."
      },
      {
        id: "focus",
        title: "Focus je viditelný",
        detail: "Prvek, na kterém je klávesnice, má zřetelný obrys."
      },
      {
        id: "trap",
        title: "Klávesnice nezůstane uvězněná",
        detail: "Z menu, dialogu i přehrávače se dá odejít klávesou Tab nebo Esc."
      },
      {
        id: "skip",
        title: "Stránka má odkaz na přeskočení obsahu",
        detail: "První prvek v tab orderu skočí rovnou na hlavní obsah."
      }
    ]
  },
  {
    id: "understandable",
    title: "Srozumitelnost",
    items: [
      {
        id: "lang",
        title: "Stránka má správný jazyk",
        detail: "Na prvku html je atribut lang, například cs."
      },
      {
        id: "labels",
        title: "Pole formuláře mají popisky",
        detail: "Každý input je spojený s labelem, ne jen s placeholderem."
      },
      {
        id: "errors",
        title: "Chyby říkají, co opravit",
        detail: "Hláška je u pole, popisuje problém a jak ho napravit."
      },
      {
        id: "headings",
        title: "Nadpisy mají logické pořadí",
        detail: "Úrovně h1 až h6 popisují strukturu, nepřeskakují se kvůli vzhledu."
      }
    ]
  },
  {
    id: "robust",
    title: "Robustnost",
    items: [
      {
        id: "buttons",
        title: "Tlačítka jsou prvky button",
        detail: "Akce, která není odkaz, je button, ne klikací div."
      },
      {
        id: "names",
        title: "Ovládací prvky mají přístupné jméno",
        detail: "Ikona bez textu má aria-label nebo skrytý text pro čtečku."
      },
      {
        id: "valid",
        title: "HTML je validní a sémantické",
        detail: "Stránka používá main, nav, button a seznamy tam, kde dávají smysl."
      }
    ]
  }
];

const groupsEl = document.querySelector("#groups");
const progressText = document.querySelector("#progress-text");
const progressBar = document.querySelector("#progress-bar");
const progress = document.querySelector("#progress");
const resetButton = document.querySelector("#reset");

let checked = ChecklistStorage.load();

function allItems() {
  const items = [];

  groups.forEach(function (group) {
    group.items.forEach(function (item) {
      items.push(item);
    });
  });

  return items;
}

function isChecked(id) {
  return checked.indexOf(id) !== -1;
}

function updateProgress() {
  const total = allItems().length;
  const done = allItems().filter(function (item) {
    return isChecked(item.id);
  }).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  progressText.textContent = "Splněno " + done + " z " + total;
  progressBar.style.width = percent + "%";
  progress.setAttribute("aria-valuenow", String(percent));
  progress.setAttribute("aria-valuetext", done + " z " + total);
}

function toggle(id, on) {
  if (on && !isChecked(id)) {
    checked.push(id);
  }

  if (!on) {
    checked = checked.filter(function (savedId) {
      return savedId !== id;
    });
  }

  ChecklistStorage.save(checked);
  updateProgress();
}

function render() {
  groupsEl.replaceChildren();

  groups.forEach(function (group) {
    const section = document.createElement("section");
    section.className = "group";
    section.setAttribute("aria-labelledby", "group-" + group.id);

    const heading = document.createElement("h2");
    heading.id = "group-" + group.id;
    heading.textContent = group.title;

    const list = document.createElement("ul");
    list.className = "group__list";

    group.items.forEach(function (item) {
      const li = document.createElement("li");
      const label = document.createElement("label");
      label.className = "item";

      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = isChecked(item.id);
      input.addEventListener("change", function () {
        toggle(item.id, input.checked);
      });

      const text = document.createElement("span");
      text.className = "item__text";

      const title = document.createElement("span");
      title.className = "item__title";
      title.textContent = item.title;

      const detail = document.createElement("span");
      detail.className = "item__detail";
      detail.textContent = item.detail;

      text.append(title, detail);
      label.append(input, text);
      li.appendChild(label);
      list.appendChild(li);
    });

    section.append(heading, list);
    groupsEl.appendChild(section);
  });

  updateProgress();
}

resetButton.addEventListener("click", function () {
  const shouldClear = window.confirm("Vymazat všechny odškrtnuté body?");

  if (!shouldClear) {
    return;
  }

  checked = [];
  ChecklistStorage.clear();
  render();
});

render();
