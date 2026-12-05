//! O que quer dizer esse ui.js?

function listarCandidatos() {
    let tabela = document.getElementById("table-body");
    tabela.innerHTML = '';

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
        botaoEditar.innerHTML = 'Editar';
        botaoEditar.onclick = function () {
        console.log('editar');
        abrirModal(candidato);
        }

        // Funcionalidades botão remover
        let botaoRemover = document.createElement("button");
        botaoRemover.innerHTML = 'Remover';
        botaoRemover.onclick = function () {
        alert('Erro ao remover!');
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

        colunaCpf.appendChild(document.createTextNode(candidato.cpf));
        colunaNome.appendChild(document.createTextNode(candidato.nome));
        colunaCelular.appendChild(document.createTextNode(candidato.celular));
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