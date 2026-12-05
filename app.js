// Días que se pueden reservar
const days = [
  { id: "lunes", label: "Lunes" },
  { id: "martes", label: "Martes" },
  { id: "miercoles", label: "Miércoles" },
  { id: "jueves", label: "Jueves" }
];

const dayList = document.querySelector("#day-list");
const totalOutput = document.querySelector("#total");
const requestInput = document.querySelector("#request-text");
const whatsappButton = document.querySelector("#whatsapp");
const whatsappNumber = "51999999999";

// Dibuja una tarjeta para cada día
function makeDayCard(day) {
  const card = document.createElement("article");
  card.className = "day-card";
  card.innerHTML = `
    <label class="day-top"><input type="checkbox" class="day-check" value="${day.id}" aria-label="Seleccionar ${day.label}"><span>${day.label}</span></label>
    <div class="fields">
      <label class="field">Personas<select class="people" aria-label="Personas para ${day.label}" disabled>
        <option value="1">1 persona</option><option value="2">2 personas</option><option value="3">3 personas</option><option value="4">4 personas</option><option value="5">5 personas</option><option value="6">6 personas</option><option value="8">8 personas</option><option value="10">10 personas</option>
      </select></label>
      <label class="field">Horario<select class="time" aria-label="Horario para ${day.label}" disabled><option>Mañana</option><option>Tarde</option><option>Noche</option></select></label>
      <label class="field">Modalidad<select class="mode" aria-label="Modalidad para ${day.label}" disabled><option>Presencial</option><option>Híbrido</option></select></label>
    </div>`;

  const check = card.querySelector(".day-check");
  check.addEventListener("change", () => {
    card.classList.toggle("selected", check.checked);
    card.querySelectorAll("select").forEach(select => select.disabled = !check.checked);
    updateSummary();
  });
  card.querySelectorAll("select").forEach(select => select.addEventListener("change", updateSummary));
  return card;
}

days.forEach(day => dayList.append(makeDayCard(day)));
requestInput.addEventListener("input", updateSummary);

// Calcula el total y prepara el enlace de WhatsApp
function updateSummary() {
  const selections = [...document.querySelectorAll(".day-card")]
    .filter(card => card.querySelector(".day-check").checked)
    .map(card => ({
      day: days.find(day => day.id === card.querySelector(".day-check").value).label,
      people: Number(card.querySelector(".people").value),
      time: card.querySelector(".time").value,
      mode: card.querySelector(".mode").value
    }));

  const total = selections.reduce((sum, item) => sum + item.people, 0);
  totalOutput.textContent = total;
  const ready = selections.length > 0;
  whatsappButton.classList.toggle("disabled", !ready);
  whatsappButton.setAttribute("aria-disabled", String(!ready));
  if (!ready) { whatsappButton.href = "#"; return; }

  const schedule = selections.map(item => `${item.day}: ${item.people} ${item.people === 1 ? "persona" : "personas"}, ${item.time.toLowerCase()}, ${item.mode.toLowerCase()}`).join("; ");
  const request = requestInput.value.trim() || "Quisiera consultar disponibilidad para reservar";
  const message = `Hola, quiero reservar. ${schedule}. Pedido: ${request}. Total estimado: ${total} ${total === 1 ? "estudiante" : "estudiantes"}.`;
  whatsappButton.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

whatsappButton.addEventListener("click", event => {
  if (whatsappButton.getAttribute("aria-disabled") === "true") event.preventDefault();
});
updateSummary();
