const exercises = [
["Respiração tranquila","Sente-se ou deite-se numa posição confortável. Inspire suavemente pelo nariz e deixe o ar sair devagar, sem forçar. Repita durante 1 a 2 minutos.","Deixe os ombros e a mandíbula descontraírem. O objetivo é respirar com conforto, não encher os pulmões ao máximo."],
["Pausa de relaxamento","Faça uma pausa de dois minutos. Repare no apoio dos pés, das costas e das mãos. Permita que o corpo fique pesado e apoiado.","Não precisa de mudar nada. Apenas observe as sensações."],
["Soltar a mandíbula","Inspire naturalmente. Ao expirar, deixe os dentes desencostarem e a língua repousar suavemente na boca. Repita cinco vezes.","A face, a respiração e o pavimento pélvico podem acompanhar-se na gestão da tensão."],
["Respiração lateral","Coloque as mãos nas costelas. Inspire suavemente e sinta uma expansão confortável para os lados; expire sem empurrar o ar.","Mantenha o movimento pequeno e confortável."],
["Consciência do apoio","Deitada ou sentada, observe os pontos do corpo que estão apoiados. Faça três respirações lentas sem prender o ar.","Escolha uma posição que não provoque dor."],
["Relaxar os ombros","Eleve os ombros suavemente ao inspirar e deixe-os descer ao expirar. Repita quatro vezes, sem esforço.","Evite movimentos bruscos ou exagerados."],
["Pavimento pélvico: perceber","Imagine a região do pavimento pélvico a amolecer e a repousar durante a expiração. Não faça força para baixo.","É uma proposta de consciência e relaxamento, não um exercício de empurrar."],
["Movimento suave da bacia","Sentada numa cadeira, faça pequenos movimentos da bacia para a frente e para trás, dentro de uma amplitude confortável.","Repita lentamente durante cerca de 30 segundos."],
["Respirar e pausar","Faça cinco ciclos de inspiração e expiração confortáveis. No fim de cada expiração, deixe surgir uma pausa natural, sem prender a respiração.","Se sentir tonturas, volte à respiração habitual."],
["Alongar os braços","Eleve os braços apenas até onde for confortável e depois deixe-os descer lentamente. Repita três vezes.","Não force os ombros nem provoque dor."],
["Relaxamento de mãos","Feche as mãos suavemente e depois abra os dedos, deixando-os relaxar. Repita cinco vezes.","Use pouca força; o movimento deve ser agradável."],
["Expiração prolongada","Inspire naturalmente e deixe a expiração durar um pouco mais, sem soprar nem fazer força. Repita cinco vezes.","Se não for confortável, respire normalmente."],
["Pausa consciente","Durante um minuto, observe três coisas que vê, dois sons que ouve e uma sensação de apoio do corpo.","Uma pequena pausa também é cuidado."],
["Mobilidade da coluna","Sentada, arredonde ligeiramente as costas e regresse à posição confortável. Faça quatro repetições lentas.","Mantenha o movimento pequeno e sem dor."],
["Descanso lateral","Deite-se de lado com almofadas a apoiar a cabeça e os joelhos. Permaneça assim durante um minuto, respirando naturalmente.","Ajuste os apoios para se sentir confortável."],
["Perceber sem contrair","Ao inspirar e expirar, observe a região pélvica sem tentar contrair. Permita que a musculatura descanse.","Nem sempre é necessário fazer contrações; a capacidade de relaxar também é importante."],
["Movimento dos tornozelos","Sentada ou deitada, mova os pés suavemente para cima e para baixo durante 30 segundos.","Faça o movimento sem pressa."],
["Respiração com as mãos","Pouse uma mão no peito e outra na barriga. Observe o movimento natural durante seis respirações, sem tentar controlá-lo.","Não existe uma forma única ou perfeita de respirar."],
["Alongamento confortável","Escolha um alongamento suave que já conheça e mantenha-o apenas enquanto for confortável, respirando normalmente.","Não faça alongamentos novos se tiver dor ou indicação para os evitar."],
["Momento de ligação","Reserve alguns minutos para estar presente com o seu bebé ou criança: olhar, falar, cantar ou fazer uma pausa tranquila em conjunto.","Siga os sinais e o conforto da criança."],
["Pausa de hidratação","Beba um copo de água com calma e aproveite para relaxar os ombros e respirar naturalmente.","Um gesto simples para cuidar de si."],
["Relaxar antes de dormir","Diminua o ritmo, encontre uma posição confortável e faça algumas respirações naturais, deixando o corpo repousar.","Não precisa de atingir um estado específico de relaxamento."],
["Gratidão pelo corpo","Pense numa coisa que o seu corpo lhe permitiu fazer hoje. Respire naturalmente durante alguns instantes.","Faça este exercício sem julgamento."],
["O seu momento de cuidado","Escolha a proposta de que mais gostou neste calendário e repita-a, adaptando-a ao seu conforto.","Se tiver sintomas ou dúvidas clínicas, procure uma avaliação individual."]
];

const grid = document.getElementById("calendar-grid");
const modal = document.getElementById("exercise-modal");
const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden","true"); };
const now = new Date();
const year = now.getFullYear();
document.getElementById("year").textContent = year;

function isAvailable(day) {
  // Calendário anual: as janelas abrem de 1 a 24 de dezembro.
  if (now.getMonth() > 11 || (now.getMonth() === 11 && now.getDate() >= 24)) return true;
  if (now.getMonth() === 11) return day <= now.getDate();
  return false;
}
function openExercise(day) {
  const [title, description, tip] = exercises[day - 1];
  document.getElementById("modal-day").textContent = `Dia ${day} · Dezembro`;
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-description").textContent = description;
  document.getElementById("modal-tip").textContent = tip;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
}
for (let day = 1; day <= 24; day++) {
  const button = document.createElement("button");
  button.className = "calendar-day";
  button.type = "button";
  button.innerHTML = `<span class="day-number">${day}</span><span class="day-label">${isAvailable(day) ? "Abrir exercício" : "Em breve"}</span>`;
  button.disabled = !isAvailable(day);
  button.setAttribute("aria-label", `Dia ${day}${isAvailable(day) ? ", abrir exercício" : ", ainda fechado"}`);
  if (isAvailable(day)) button.addEventListener("click", () => openExercise(day));
  grid.appendChild(button);
}
document.getElementById("modal-close").addEventListener("click", closeModal);
document.getElementById("modal-done").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded","false");
}));
