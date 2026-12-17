/////////////////////////////////////////////////////////
// Abrir o modal e o overlay
/////////////////////////////////////////////////////////

const createShortcutsButton = document.querySelector("#shortcutsCreateButton");
const modalShortcuts = document.querySelector(".create__shortcuts");
const overlayShortcuts = document.querySelector(".overlay-shortcuts");

createShortcutsButton.addEventListener("click", () => {
  modalShortcuts.classList.add("active");
  overlayShortcuts.classList.add("active");
});

/////////////////////////////////////////////////////////
// Apos de abrir (Cancelar)
/////////////////////////////////////////////////////////

const cancelModelButton = document.querySelector("#shortcutsCancelButton");

function fecharModal() {
  modalShortcuts.classList.remove("active");
  overlayShortcuts.classList.remove("active");
  inputModelUrl.value = "";
  inputModelName.value = "";
  editingShortcut = null;
  verificarCampos(); //function criada na linha 47
}

cancelModelButton.addEventListener("click", fecharModal);

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    fecharModal(); //function criada na linha 20
    fecharTodosMenus(); //function criada na linha 151
  }
});

/////////////////////////////////////////////////////////
// Apos de abrir (Concluido)
/////////////////////////////////////////////////////////

const inputModelName = document.querySelector("#shortcutsNameInput");
const inputModelUrl = document.querySelector("#shortcutsUrlInput");
const completedModelButton = document.querySelector(
  "#shortcutsCompletedButton",
);

function verificarCampos() {
  const nomePreenchido = inputModelName.value.trim() !== "";
  const urlPreenchido = inputModelUrl.value.trim() !== "";

  if (nomePreenchido && urlPreenchido) {
    completedModelButton.classList.add("active");
  } else {
    completedModelButton.classList.remove("active");
  }
}

document.addEventListener("input", verificarCampos);

/////////////////////////////////////////////////////////
// Criação do Atalho
/////////////////////////////////////////////////////////

//Fucionar quando estiver com active

const listShortcut = document.querySelector(".main__google-shortcuts"); // Para localizar

completedModelButton.addEventListener("click", () => {
  if (!completedModelButton.classList.contains("active")) return;

  const nameValue = inputModelName.value.trim(); //VALOR DO NOME
  const urlValue = inputModelUrl.value.trim(); //VALOR DA URL

  //estava aqui

  if(editingShortcut){
    editingShortcut.querySelector(".shortcuts-text").textContent = nameValue;
    editingShortcut.querySelector(".shortcuts__link").href = urlValue
    saveShortcut()
  } else {
    createShortcut(nameValue, urlValue)
  }
  /////////////////////////////////////////////////////////
  // 3 pontinhos
  ///////////////////////////////////////////////////////

  fecharModal();
  updateCreateShortcuts(); //function criada na linha 100
});

function createShortcut(name, url){
    const shortcut = document.createElement("div");
  shortcut.className = "shortcuts__item";
  createShortcutsButton.before(shortcut);
  shortcut.innerHTML = `
          <a href="${url}" class="shortcuts__link">
            <div class="shortcuts-icon">
              <img src="https://www.google.com/s2/favicons?domain=${url}&sz=64" alt="${name}" />
            </div>
            <div class="shortcuts-text">${name}</div>
          </a>
          <button id="shortcutsMenuButton" class="shortcuts__menu">
            <img src="assets/img/pontinhos.png" alt="Menu" />
          </button>
          <div class="shortcuts__dropdown disabled">
            <button id="dropdownEditButton" class="dropdown__edit">
              Editar atalho
            </button>
            <button id="dropdownRemoveButton" class="dropdown__remove">
              Remover
            </button>
            `;
            openShortcutMenu(shortcut);
            saveShortcut()
  }


  /////////////////////////////////////////////////////////
  // Salvar atalho
  ///////////////////////////////////////////////////////

  function saveShortcut() {
  const atalhos = []                                  

  document.querySelectorAll(".shortcuts__item").forEach((item) => {
    atalhos.push({                                
      nome: item.querySelector(".shortcuts-text").textContent,
      url:  item.querySelector(".shortcuts__link").href
    })
  })

  localStorage.setItem("atalhos", JSON.stringify(atalhos))  
}

document.addEventListener("keydown", (evento) => {
  if (evento.key !== "Enter") return;
  if (!modalShortcuts.classList.contains("active")) return;
  if (!completedModelButton.classList.contains("active")) return;

  completedModelButton.click(); //simulando a ação do click
});

const updateCreateButton = document.querySelector(".shortcuts__create");

function updateCreateShortcuts() {
  const amountShortcutsItem = document.querySelectorAll(".shortcuts__item");
  const lengthShortcuts = amountShortcutsItem.length;

  if (lengthShortcuts >= 10) {
    updateCreateButton.classList.add("disabled");
  } else {
    updateCreateButton.classList.remove("disabled");
  }
}

/////////////////////////////////////////////////////////
// Abrir menu do atalho
/////////////////////////////////////////////////////////
let editingShortcut = null; //let para editar atalho

function openShortcutMenu(item) {
  const buttonDropdown = item.querySelector(".shortcuts__dropdown");
  const removeShortcut = item.querySelector(".dropdown__remove");
  const shortcutMenu = item.querySelector(".shortcuts__menu");

  shortcutMenu.addEventListener("click", (evento) => {
    evento.stopPropagation();
    buttonDropdown.classList.add("active");
  });

  buttonDropdown.addEventListener("click", (evento) => {
    evento.stopPropagation();
  });

  removeShortcut.addEventListener("click", () => {
    item.remove();
    updateCreateShortcuts();
    saveShortcut()
  });

/////////////////////////////////////////////////////////
// editar atalho dentro da function 
/////////////////////////////////////////////////////////

  const editShortcut = item.querySelector(".dropdown__edit");
  editShortcut.addEventListener("click", () => {
    editingShortcut = item;
    inputModelName.value = item.querySelector(".shortcuts-text").textContent;
    inputModelUrl.value = item.querySelector(".shortcuts__link").href;
    createShortcutsButton.click();
    verificarCampos();
  });
}

document.querySelectorAll(".shortcuts__item").forEach(openShortcutMenu);

// serve para remover o active dos menu
function fecharTodosMenus() {
  document.querySelectorAll(".shortcuts__dropdown").forEach((d) => {
    d.classList.remove("active");
  });
}

/////////////////////////////////////////////////////////
// Salvar apos de editar
/////////////////////////////////////////////////////////


document.addEventListener("click", fecharTodosMenus);

function loadShortcuts() {
  const salvos = localStorage.getItem("atalhos")

  if (!salvos) {
    createShortcut("Google", "https://www.google.com")
    return
  }

  const atalhos = JSON.parse(salvos)

  if (atalhos.length === 0) {
    createShortcut("Google", "https://www.google.com")
    return
  }

  atalhos.forEach((a) => {
    createShortcut(a.nome, a.url)
  })
}

loadShortcuts()