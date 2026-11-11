export class LinksView {
  constructor(elementos, viewModel, apiClient) {
    this.el = elementos;

    this.el.links.addEventListener("click", (evento) => {
      const botao = evento.target.closest("[data-pergunta]");
      if (!botao) return;

      this.el.chat.scrollIntoView({ behavior: "smooth", block: "start" });
      viewModel.enviar(botao.dataset.pergunta);
    });

    apiClient
      .buscarConfig()
      .then(({ whatsappUrl }) => {
        this.el.whatsapp.href = whatsappUrl;
      })
      .catch(() => {
        this.el.whatsapp.hidden = true;
      });
  }
}
