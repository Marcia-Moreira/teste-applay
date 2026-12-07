//! O que quer dizer esse ui.js?

//! Formata CPF dos já cadastrados (11 dígitos) para o padrão 000.000.000-00
function formatarCPF(cpf) {
    const digitos = cpf.replace(/\D/g, '');
    return digitos.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}
//! Formatar celular dos já cadastrados (11 dígitos) para o padrão (00) 00000-0000
function formatarCelular(celular) {
    const digitos = celular.replace(/\D/g, '');
    return digitos.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
}

function listarCandidatos() {
    let tabela = document.getElementById("table-body");
    tabela.innerHTML = '';

    // ! [ABC] Adicionei a função para ler do local storage, caso exista, para manter os dados persistentes entre as sessões do usuário.
    const candidatos = getCandidatos(); 

    for (let candidato of candidatos) {
        let linha = document.createElement("tr");

        let colunaCpf = document.createElement("td");
        let colunaNome = document.createElement("td");
        let colunaCelular = document.createElement("td");
        let colunaEmail = document.createElement("td");
        let colunaSexo = document.createElement("td");
        let colunaNascimento = document.createElement("td");
        let colunaSkills = document.createElement("td");
        let colunaEditar = document.createElement("td");
        let colunaRemover = document.createElement("td");

        // Funcionalidades botão editar
        let botaoEditar = document.createElement("button");
        botaoEditar.className = 'btn btn-outline-warning btn-sm d-flex align-items-center justify-content-center gap-2 w-100 h-100';
        botaoEditar.innerHTML = '<i class="fa-solid fa-pen"></i>Editar';
        //! [ABC] Mudei era btn-primary
        // botaoEditar.className = 'btn btn-warning';
        botaoEditar.onclick = function () {
        console.log('editar');
        abrirModal(candidato);
        }

        // Funcionalidades botão remover
        let botaoRemover = document.createElement("button");
        botaoRemover.className = 'btn btn-outline-danger btn-sm d-flex align-items-center justify-content-center gap-2 w-100 h-100';
        botaoRemover.innerHTML = '<i class="fa-solid fa-trash"></i>Remover';
        // ! [ABC] Adiciona classes do Bootstrap para estilizar o botão de remover como vermelho (btn-danger) e o botão de editar como azul (btn-primary). Isso melhora a aparência visual dos botões na interface do usuário.
        // botaoRemover.className = 'btn btn-danger';
        botaoRemover.onclick = function () {
            // alert('Erro ao remover!');
            Swal.fire({
                title: 'Remover candidato?',
                text: `Tem certeza que deseja remover ${candidato.nome}?`,
                icon: 'warning',
                showCancelButton: true,
                //! confirmButtonColor: '#3085d6',
                //! cancelButtonColor: '#d33',
                confirmButtonText: 'Sim, remover!',
                cancelButtonText: 'Cancelar',
                //! DESLIGA o estilo padrão do SweetAlert
                // buttonsStyling: false,
                //! [ABC] Adicionei customClass para estilizar o SweetAlert2 com classes CSS personalizadas. Isso permite que você aplique estilos específicos ao popup, título, botões e ícone do alerta, melhorando a aparência visual da interface do usuário.
                customClass: {
                    popup: 'meu-swal-popup',
                    title: 'meu-swal-titulo',
                    confirmButton: 'meu-swal-btn-confirmar',
                    cancelButton: 'meu-swal-btn-cancelar',
                    icon: 'meu-swal-icone'
                    // confirmButton: 'btn btn-danger',
                    // cancelButton: 'btn btn-secondary'
                }
            }).then((result) => {
                if (result.isConfirmed) {
                    removerCandidato(candidato.id);
                    listarCandidatos();
                    Swal.fire({
                        title: 'Removido!',
                        text: 'O candidato foi removido.',
                        icon: 'success'
                    });
                }
            });
        }

        let arrSkills = [];
        if(candidato.skills.html){
        arrSkills.push('HTML');
        }
        if(candidato.skills.css){
        arrSkills.push('CSS');
        }
        if(candidato.skills.js){
        arrSkills.push('JS');
        }

        //! Ajuste para Carregar os dados já formatados
        colunaCpf.appendChild(document.createTextNode(formatarCPF(candidato.cpf)));
        colunaNome.appendChild(document.createTextNode(candidato.nome));
        //! Ajuste para Carregar os dados já formatados
        colunaCelular.appendChild(document.createTextNode(formatarCelular(candidato.celular)))
        colunaEmail.appendChild(document.createTextNode(candidato.email));
        colunaSexo.appendChild(document.createTextNode(candidato.sexo));
        colunaNascimento.appendChild(document.createTextNode(candidato.nascimento));
        colunaSkills.appendChild(document.createTextNode(arrSkills.join(', ')));
        colunaEditar.appendChild(botaoEditar);
        colunaRemover.appendChild(botaoRemover);

        linha.appendChild(colunaCpf);
        linha.appendChild(colunaNome);
        linha.appendChild(colunaCelular);
        linha.appendChild(colunaEmail);
        linha.appendChild(colunaSexo);
        linha.appendChild(colunaNascimento);
        linha.appendChild(colunaSkills);
        linha.appendChild(colunaEditar);
        linha.appendChild(colunaRemover);

        tabela.appendChild(linha);
    }
}