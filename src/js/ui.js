function formatarCPF(cpf) {
    const digitos = cpf.replace(/\D/g, '');
    return digitos.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}
// Formatar celular dos já cadastrados (11 dígitos) para o padrão (00) 00000-0000
function formatarCelular(celular) {
    const digitos = celular.replace(/\D/g, '');
    return digitos.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
}

function listarCandidatos() {
    let tabela = document.getElementById("table-body");
    tabela.innerHTML = '';

    const candidatos = getCandidatos();

    for (let candidato of candidatos) {
        let linha = document.createElement("tr");

        let colunaCpf = document.createElement("td");
        colunaCpf.className = "text-nowrap";

        let colunaNome = document.createElement("td");
        colunaNome.className = "text-nowrap";

        let colunaCelular = document.createElement("td");
        colunaCelular.className = "text-nowrap";

        let colunaEmail = document.createElement("td");
        colunaEmail.className = "text-truncate";
        colunaEmail.style.maxWidth = "180px";
        colunaEmail.title = candidato.email;

        let colunaSexo = document.createElement("td");
        let colunaNascimento = document.createElement("td");
        colunaNascimento.className = "text-nowrap";

        let colunaSkills = document.createElement("td");
        colunaSkills.className = "text-nowrap";
        
        let colunaEditar = document.createElement("td");
        let colunaRemover = document.createElement("td");

        // Funcionalidades botão editar
        let botaoEditar = document.createElement("button");
        botaoEditar.className = 'btn btn-outline-warning btn-sm d-flex align-items-center justify-content-center gap-2 w-100 h-100';
        botaoEditar.innerHTML = '<i class="fa-solid fa-pen"></i><span class="d-none d-sm-inline ms-1">Editar</span>';
        // botaoEditar.className = 'btn btn-warning';
        botaoEditar.onclick = function () {
        console.log('editar');
        abrirModal(candidato);
        }

        // Funcionalidades botão remover
        let botaoRemover = document.createElement("button");
        botaoRemover.className = 'btn btn-outline-danger btn-sm d-flex align-items-center justify-content-center gap-2 w-100 h-100';
        botaoRemover.innerHTML = '<i class="fa-solid fa-trash"></i><span class="d-none d-sm-inline ms-1">Remover</span>';
        // botaoRemover.className = 'btn btn-danger';
        botaoRemover.onclick = function () {
            // alert('Erro ao remover!');
            Swal.fire({
                title: 'Remover candidato?',
                text: `Tem certeza que deseja remover ${candidato.nome}?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Sim, remover!',
                cancelButtonText: 'Cancelar',
                // buttonsStyling: false,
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

        // Ajuste para Carregar os dados já formatados
        colunaCpf.appendChild(document.createTextNode(formatarCPF(candidato.cpf)));
        colunaNome.appendChild(document.createTextNode(candidato.nome));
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