let elements = [];
let idCounter = 1;

function chargerDepuisHTML() {
  const rows = document.querySelectorAll("#tableElements tbody tr");

  rows.forEach(row => {
    const tds = row.querySelectorAll("td");

    const id = Number(tds[0].textContent);
    const nom = tds[1].textContent;
    const prix = Number(tds[2].textContent);
    const quantite = Number(tds[3].textContent);

    elements.push({ id, nom, prix, quantite });

    if (id >= idCounter) idCounter = id + 1;
  });

  calculerTotal();
}

window.onload = chargerDepuisHTML;

function ajouterElement() {
  const nom = document.getElementById("nom").value.trim();
  const prix = Number(document.getElementById("prix").value);
  const quantite = Number(document.getElementById("quantite").value);

  if (nom === "" || isNaN(prix) || isNaN(quantite)) {
    alert("Remplir tous les champs !");
    return;
  }

  const element = { id: idCounter++, nom, prix, quantite };
  elements.push(element);

  afficherElements();
  calculerTotal();

  document.getElementById("nom").value = "";
  document.getElementById("prix").value = "";
  document.getElementById("quantite").value = "";
}

function afficherElements() {
  const tbody = document.querySelector("#tableElements tbody");
  tbody.innerHTML = "";

  elements.forEach(el => {
    const tr = document.createElement("tr");
    tr.setAttribute("data-id", el.id);

    tr.innerHTML = `
      <td>${el.id}</td>
      <td>${el.nom}</td>
      <td>${el.prix}</td>
      <td>${el.quantite}</td>
      <td>
        <button onclick="modifierElement(${el.id})">Modifier</button>
        <button onclick="enregistrerElement(${el.id})" style="display:none;">Enregistrer</button>
        <button onclick="supprimerElement(${el.id})">Supprimer</button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

function supprimerElement(id) {
  elements = elements.filter(el => el.id !== id);
  afficherElements();
  calculerTotal();
}

function modifierElement(id) {
  const tr = document.querySelector(`tr[data-id="${id}"]`);
  if (!tr) return;

  const tds = tr.querySelectorAll("td");

  const nom = tds[1].textContent;
  const prix = tds[2].textContent;
  const quantite = tds[3].textContent;

  tds[1].innerHTML = `<input type="text" value="${nom}">`;
  tds[2].innerHTML = `<input type="number" value="${prix}">`;
  tds[3].innerHTML = `<input type="number" value="${quantite}">`;

  const buttons = tds[4].querySelectorAll("button");
  buttons[0].style.display = "none";   
  buttons[1].style.display = "inline"; 
}

function enregistrerElement(id) {
  const tr = document.querySelector(`tr[data-id="${id}"]`);
  if (!tr) return;

  const inputs = tr.querySelectorAll("input");

  const newNom = inputs[0].value.trim();
  const newPrix = Number(inputs[1].value);
  const newQuantite = Number(inputs[2].value);

  if (newNom === "" || isNaN(newPrix) || isNaN(newQuantite)) {
    alert("Valeurs invalides !");
    return;
  }

  const index = elements.findIndex(el => el.id === id);
  if (index !== -1) {
    elements[index].nom = newNom;
    elements[index].prix = newPrix;
    elements[index].quantite = newQuantite;
  }

  afficherElements();
  calculerTotal();
}

function calculerTotal() {
  let total = 0;
  elements.forEach(el => total += el.prix * el.quantite);
  document.getElementById("total").textContent = total;
}
