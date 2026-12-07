const ChecklistStorage = (function () {
  const KEY = "accessibility-checklist";

  function load() {
    const raw = localStorage.getItem(KEY);

    if (!raw) {
      return [];
    }

    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function save(ids) {
    localStorage.setItem(KEY, JSON.stringify(ids));
  }

  function clear() {
    localStorage.removeItem(KEY);
  }

  return {
    load: load,
    save: save,
    clear: clear
  };
})();
