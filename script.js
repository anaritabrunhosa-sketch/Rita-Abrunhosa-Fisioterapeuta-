// O calendário só é apresentado através do link enviado no email de inscrição.
const hasAdventAccess = new URLSearchParams(window.location.search).get("acesso") === "advento2026";
const signupSection = document.getElementById("advent-signup");
const calendarContent = document.getElementById("advent-calendar-content");
if (hasAdventAccess) {
  signupSection.hidden = true;
  calendarContent.hidden = false;
} else {
  signupSection.hidden = false;
  calendarContent.hidden = true;
}

const exercises = [
  ["Respiração diafragmática","Deita-te confortavelmente, com os joelhos dobrados e os pés apoiados. Coloca uma mão no peito e outra no abdómen. Inspira suavemente pelo nariz, observando o movimento natural do abdómen, e deixa o ar sair sem esforço. Repete durante 1 a 2 minutos.","Não precisas de respirar fundo nem de controlar o movimento. Procura conforto; se sentires tonturas ou desconforto, retoma a respiração habitual."],
  ["Conhecer os sinais do corpo","Faz uma pausa e observa como te sentes hoje: energia, tensão, conforto e respiração. Não precisas de alterar nada; basta reconhecer o que o corpo te está a comunicar.","Não há respostas certas ou erradas. A observação é o primeiro passo para conheceres melhor o teu corpo."],
  ["O pavimento pélvico: onde fica?","O pavimento pélvico é um conjunto de músculos e tecidos na base da bacia. Hoje, procura identificar mentalmente esta região, sem contrair nem fazer força.","A consciência corporal não exige contrações. Se tiveres dor ou dúvidas, uma avaliação individual pode ajudar."],
  ["Respiração lateral","Coloca as mãos nas costelas. Inspira suavemente e repara se sentes uma expansão confortável para os lados. Expira sem empurrar o ar. Repete algumas vezes.","Mantém o movimento natural e confortável, sem prender a respiração."],
  ["Relaxar a mandíbula","Deixa os dentes desencostarem e a língua repousar suavemente na boca. Inspira e expira naturalmente, permitindo que a face descontraia.","Observa se consegues libertar alguma tensão, sem forçar."],
  ["Pavimento pélvico: relaxar também importa","Ao respirar, dirige a atenção à região pélvica e imagina-a a repousar. Não empurres para baixo nem faças contrações voluntárias.","A capacidade de contrair e de relaxar é relevante. O exercício não substitui uma avaliação individual."],
  ["Conhecer os hábitos da bexiga","Ao longo do dia, repara nos teus hábitos urinários: quando vais à casa de banho e se sentes urgência ou desconforto. Observa sem alterar deliberadamente a rotina.","Se existirem perdas, dor, ardor ou urgência frequente, procura aconselhamento de um profissional de saúde."],
  ["Intestino: observar sem julgar","Pensa nos teus hábitos intestinais e observa se existe conforto, regularidade ou esforço. Se quiseres, regista dúvidas para conversar numa consulta.","Evita fazer força ou mudar hábitos de forma brusca. Sintomas persistentes merecem avaliação."],
  ["Bexiga e intestino: escutar os sinais","Hoje, procura respeitar os sinais naturais do teu corpo e reserva tempo, privacidade e tranquilidade para as necessidades fisiológicas.","Não adies repetidamente a ida à casa de banho nem forces a evacuação. Em caso de sintomas, pede orientação clínica."],
  ["Movimento suave da bacia","Sentada numa cadeira, faz pequenos movimentos da bacia para a frente e para trás, dentro de uma amplitude confortável. Repete lentamente durante cerca de 30 segundos.","O movimento deve ser suave e não provocar dor."],
  ["Mobilidade da coluna","Sentada, arredonda ligeiramente as costas e regressa à posição confortável. Faz quatro repetições lentas, acompanhando o movimento com a respiração natural.","Mantém uma amplitude pequena e confortável."],
  ["Movimentar os tornozelos","Sentada ou deitada, move os pés suavemente para cima e para baixo durante cerca de 30 segundos.","Faz o movimento sem pressa e interrompe se surgir dor."],
  ["Gravidez: escutar as mudanças","Reserva um momento para observar como te sentes nesta fase: conforto, descanso, respiração e necessidades do dia. Escolhe uma pequena forma de te apoiares melhor.","Cada gravidez é diferente. Adapta as atividades às tuas indicações clínicas e pede orientação se tiveres dúvidas."],
  ["Pós-parto: respeitar o teu ritmo","O pós-parto é um período de adaptação. Hoje, reconhece uma coisa de que precisas — descanso, apoio, informação ou tempo — e considera como a podes pedir.","A recuperação é individual. Não compares o teu percurso com o de outras pessoas."],
  ["Uma posição de descanso","Experimenta deitar-te de lado com almofadas a apoiar a cabeça e os joelhos. Permanece assim durante um minuto, respirando naturalmente.","Ajusta os apoios ao teu conforto. Na gravidez, segue as recomendações da tua equipa de saúde."],
  ["Pós-parto: quando pedir apoio","Pensa nas dúvidas que gostarias de esclarecer sobre recuperação, pavimento pélvico, cicatrizes, perdas urinárias ou dor. Anota-as para uma conversa com um profissional.","Não tens de normalizar dor, perdas ou desconforto. Uma avaliação pode ajudar a perceber o que se passa."],
  ["Tempo de ligação com o bebé","Reserva alguns minutos para estar presente com o teu bebé: olhar, falar, cantar ou simplesmente partilhar uma pausa tranquila.","Segue os sinais do bebé e respeita sempre o seu conforto e segurança."],
  ["Brincar e explorar o movimento","Se acompanhares uma criança, oferece-lhe um momento de brincadeira adequado à idade, num espaço seguro, deixando-a explorar ao seu ritmo.","A brincadeira deve ser supervisionada e adaptada à fase de desenvolvimento da criança."],
  ["Observar o desenvolvimento","Hoje, observa uma conquista ou uma forma de explorar o mundo da criança que acompanhas. Valoriza o seu percurso, sem comparações.","Cada criança tem o seu ritmo. Se algo te preocupa, conversa com o pediatra ou fisioterapeuta."],
  ["Uma pausa para ti","Faz uma pausa de um minuto. Repara no apoio dos pés, das costas e das mãos e deixa os ombros descontraírem.","Não precisas de mudar nada. Apenas oferece a ti própria um momento de atenção."],
  ["Hidratação consciente","Bebe água com calma e aproveita este momento para fazer uma pausa e perceber como te sentes.","Um gesto simples pode ser um lembrete para cuidares de ti ao longo do dia."],
  ["Uma surpresa para o teu bem-estar","Escolhe uma das propostas deste calendário de que tenhas gostado e reserva alguns minutos para a repetir, sempre de forma confortável.","A melhor proposta é aquela que respeita as tuas necessidades e o teu momento."],
  ["Natal: agradecer ao corpo","Pensa numa coisa que o teu corpo te permitiu viver, sentir ou fazer este ano. Dá espaço a esse pensamento, sem julgamento.","O cuidado também passa por reconhecer o caminho percorrido."],
  ["Natal: o teu compromisso de cuidado","Escolhe uma intenção simples para levares contigo: escutar mais o corpo, pedir ajuda quando precisas ou reservar tempo para ti e para a tua família.","Obrigada por acompanhares este calendário. Que o novo ano traga saúde, confiança e cuidado."]
];

const categories = [
  { title: "Conhecer o corpo", days: [1, 2, 3] },
  { title: "Respiração e pavimento pélvico", days: [4, 5, 6] },
  { title: "Bexiga e intestino", days: [7, 8, 9] },
  { title: "Movimento e consciência corporal", days: [10, 11, 12] },
  { title: "Gravidez e pós-parto", days: [13, 14, 15, 16] },
  { title: "Fisioterapia pediátrica e bebé", days: [17, 18, 19] },
  { title: "Autocuidado e bem-estar", days: [20, 21] },
  { title: "Surpresa especial", days: [22] },
  { title: "Natal", days: [23, 24] }
];

const grid = document.getElementById("calendar-grid");
const list = document.getElementById("calendar-list");
const listToggle = document.getElementById("calendar-list-toggle");
const modal = document.getElementById("exercise-modal");
const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); };
const now = new Date();
document.getElementById("year").textContent = now.getFullYear();

function isAvailable(day) {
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
  modal.setAttribute("aria-hidden", "false");
}
function makeDayButton(day, listMode = false) {
  const [title] = exercises[day - 1];
  const available = isAvailable(day);
  const button = document.createElement("button");
  button.type = "button";
  button.className = listMode ? "calendar-list-day" : "calendar-day";
  button.disabled = !available;
  button.setAttribute("aria-label", `Dia ${day}: ${title}${available ? "" : ", ainda fechado"}`);
  if (listMode) {
    const number = document.createElement("span");
    number.className = "list-day-number";
    number.textContent = String(day);
    const name = document.createElement("span");
    name.className = "list-day-title";
    name.textContent = title;
    const status = document.createElement("span");
    status.className = "list-day-status";
    status.textContent = available ? "Abrir surpresa" : "Em breve";
    button.append(number, name, status);
  } else {
    const number = document.createElement("span");
    number.className = "day-number";
    number.textContent = String(day);
    const label = document.createElement("span");
    label.className = "day-label";
    label.textContent = available ? "Abrir surpresa" : "Em breve";
    button.append(number, label);
  }
  if (available) button.addEventListener("click", () => openExercise(day));
  return button;
}
for (let day = 1; day <= 24; day++) grid.appendChild(makeDayButton(day));
categories.forEach(category => {
  const section = document.createElement("section");
  section.className = "calendar-list-category";
  const heading = document.createElement("h3");
  heading.textContent = category.title;
  const days = document.createElement("div");
  days.className = "calendar-list-days";
  category.days.forEach(day => days.appendChild(makeDayButton(day, true)));
  section.append(heading, days);
  list.appendChild(section);
});
listToggle.addEventListener("click", () => {
  const showingList = list.hidden;
  list.hidden = !showingList;
  grid.hidden = showingList;
  listToggle.textContent = showingList ? "Ver calendário em grelha" : "Ver todas em lista";
  listToggle.setAttribute("aria-expanded", String(showingList));
});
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
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
