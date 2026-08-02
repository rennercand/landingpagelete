// Configure somente os números, sem espaços ou símbolos. Ex.: 5511999999999
const WHATSAPP_NUMBER = "";
const INSTAGRAM_URL = "";

const defaultMessage = "Olá, Dona Lete! Vim pelo site e gostaria de conhecer as bolsas e os tapetes disponíveis.";

function whatsappUrl(message = defaultMessage) {
  if (!WHATSAPP_NUMBER) return "#contato";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll(".js-whatsapp").forEach((link) => {
  link.href = whatsappUrl(link.dataset.message || defaultMessage);
  if (WHATSAPP_NUMBER) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
});

document.querySelector("#order-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "Olá, Dona Lete! Vim pelo site e gostaria de encomendar um tapete.",
    "",
    data.get("nome") ? `Meu nome: ${data.get("nome")}` : null,
    data.get("tamanho") ? `Tamanho aproximado: ${data.get("tamanho")}` : null,
    data.get("cor") ? `Cor desejada: ${data.get("cor")}` : null,
    data.get("observacao") ? `Observação: ${data.get("observacao")}` : null,
    "",
    "Pode me enviar os modelos disponíveis e confirmar valor e prazo?",
  ].filter(Boolean).join("\n");

  if (!WHATSAPP_NUMBER) {
    document.querySelector("#form-status").textContent = "O número do WhatsApp será configurado antes da publicação.";
    return;
  }
  window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
});

document.querySelector("#year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
