const btnInscricao = document.getElementById('submit-btn') as HTMLButtonElement | null;
const modalLogin = document.getElementById('modal-login') as HTMLDivElement | null;
const btnFecharModal = document.getElementById('btn-fechar-modal') as HTMLButtonElement | null;
const btnGoogle = document.getElementById('btn-google') as HTMLButtonElement | null;

// Função para abrir o modal aplicando os estilos críticos direto pelo JS
const abrirModal = (event: Event): void => {
  event.preventDefault(); 
  
  if (modalLogin) {
    // Injeta os estilos fixos diretamente no elemento para garantir que ele apareça na tela inteira
    modalLogin.style.position = 'fixed';
    modalLogin.style.top = '0';
    modalLogin.style.left = '0';
    modalLogin.style.width = '100vw';
    modalLogin.style.height = '100vh';
    modalLogin.style.backgroundColor = 'rgba(0, 0, 0, 0.85)';
    modalLogin.style.backdropFilter = 'blur(5px)';
    modalLogin.style.zIndex = '99999';
    modalLogin.style.justifyContent = 'center';
    modalLogin.style.alignItems = 'center';
    
    // Altera o display para mostrar o modal
    modalLogin.style.display = 'flex';
    console.log("Modal aberto!");
  }
};

const fecharModal = (): void => {
  if (modalLogin) {
    modalLogin.style.display = 'none';
  }
};

// Vincula os cliques
if (btnInscricao) {
  btnInscricao.addEventListener('click', abrirModal);
}

btnFecharModal?.addEventListener('click', fecharModal);

modalLogin?.addEventListener('click', (e: MouseEvent): void => {
  if (e.target === modalLogin) {
    fecharModal();
  }
});

btnGoogle?.addEventListener('click', (): void => {
  console.log('Login com o Google clicado!');
});