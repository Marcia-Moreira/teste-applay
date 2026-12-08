//! `candidatos` foi movido para storage.js.

function abrirModal(candidato) {
  if (candidato) {
    document.getElementById("id").value = candidato.id;
    document.getElementById("cpf").value = candidato.cpf;
    document.getElementById("nome").value = candidato.nome;
    document.getElementById("celular").value = candidato.celular;
    document.getElementById("email").value = candidato.email;
    if(candidato.sexo=='Masculino'){
      document.getElementById("sexoMasculino").checked = true;
    }else{
      document.getElementById("sexoFeminino").checked = true;
    }
    document.getElementById("nascimento").value = candidato.nascimento.split('/').reverse().join('-');
    document.getElementById("skillHtml").checked = candidato.skills.html;
    document.getElementById("skillCss").checked = candidato.skills.css;
    document.getElementById("skillJs").checked = candidato.skills.js;
    
    //* CPF ficará imutável após cadastro (regra de negócio)
    document.getElementById("cpf").disabled = true;
    document.getElementById("aviso-cpf").style.display = 'block';

    //! Reaplica a máscara sobre o valor que veio do storage (que está sem máscara)
    $('#cpf').trigger('input');
    $('#celular').trigger('input');
  } else {
    //* Novo cadastro: CPF liberado
    document.getElementById("cpf").disabled = false;
    document.getElementById("aviso-cpf").style.display = 'none';
  }

  $('#candidatoModal').modal('show');
}

function fecharModal() {
  $('#candidatoModal').modal('hide');
  $('body').removeClass('modal-open');
  $('body').removeAttr('style');
  $('.modal-backdrop').remove();

  document.getElementById("id").value = "";
  document.getElementById("cpf").value = "";
  document.getElementById("nome").value = "";
  document.getElementById("celular").value = "";
  document.getElementById("email").value = "";
  document.getElementById("sexoMasculino").checked = true;
  document.getElementById("nascimento").value = '';
  document.getElementById("skillHtml").checked = false;
  document.getElementById("skillCss").checked = false;
  document.getElementById("skillJs").checked = false;
  //* Destrava o CPF para o próximo cadastro
  document.getElementById("cpf").disabled = false;
  document.getElementById("aviso-cpf").style.display = 'none';
}

function salvar() {
  let id = document.getElementById("id").value;
  let cpf = document.getElementById("cpf").value;
  let nome = document.getElementById("nome").value;
  let celular = document.getElementById("celular").value;
  let email = document.getElementById("email").value;
  let nascimento = document.getElementById("nascimento").value.split('-').reverse().join('/');
  let sexo = document.getElementById("sexoMasculino").checked;
  let skillHtml = document.getElementById("skillHtml").checked;
  let skillCss = document.getElementById("skillCss").checked;
  let skillJs = document.getElementById("skillJs").checked;

  let candidato = {
    id: id!=''?id:new Date().getTime(),
    cpf: cpf,
    nome: nome,
    celular: celular,
    email: email,
    sexo: sexo?'Masculino':'Feminino',
    nascimento: nascimento,
    skills: {
      html: skillHtml,
      css: skillCss,
      js: skillJs
    }
  };

  // Fazer validações aqui
  //* Validação do Formulário: chama a função pura do validators.js e verifica o resultado
  const resultadoValidacao = validarFormulario(candidato, getCandidatos());
  if (!resultadoValidacao.valido) {
    //* mostra os erros na tela e interrompe o salvamento
    // alert(resultadoValidacao.erros.join('\n'));
    // * SweetAlert2
    Swal.fire({
      title: 'Erro de validação',
      html: resultadoValidacao.erros.join('<br>'),
      icon: 'error',
      confirmButtonText: 'OK',
      confirmButtonColor: '#2563EB',
    });
    return;
  }
  // Fazer validações aqui

  //! pega a lista atual do storage
  const lista = getCandidatos();

  if(id!=''){
    let checkCandidato = lista.find(e=>e.id == candidato.id);
    checkCandidato.cpf = candidato.cpf;
    checkCandidato.nome = candidato.nome;
    checkCandidato.celular = candidato.celular;
    checkCandidato.email = candidato.email;
    checkCandidato.sexo = candidato.sexo;
    checkCandidato.nascimento = candidato.nascimento;
    checkCandidato.skills = candidato.skills;
  }else{
    lista.push(candidato);
  }

  //* salvar a lista de canditatos atualizada no local storage
  //! persiste no localStorage
  salvarCandidatos(lista);

  //* Feedback Positivo
  Swal.fire({
  title: 'Salvo!',
  text: 'Candidato cadastrado com sucesso.',
  icon: 'success',
  timer: 1500,
  showConfirmButton: false
});

  fecharModal();
  listarCandidatos();
}

//! `listarCandidatos` foi movida para ui.js (mexe no DOM). Chamada abaixo usa a versão global.
listarCandidatos();

//Trecho responsável pelo filtro da tabela, Mascaras e Navegação
$(document).ready(function () {
  // Máscara de CPF e Celular com jQuery Mask Plugin
  $('#cpf').mask('000.000.000-00');
  $('#celular').mask('(00) 00000-0000');

  // Pula foco quando CPF completo
  $('#cpf').on('input', function() {
    if ($(this).val().replace(/\D/g, '').length === 11) {
      $('#nome').focus();
    }
  });

  // Pula foco quando celular completo
  $('#celular').on('input', function() {
    if ($(this).val().replace(/\D/g, '').length === 11) {
      $('#email').focus();
    }
  });

  // Move o foco do e-mail para a data assim que o e-mail parecer completo
  $('#email').on('input', function() {
    const valor = $(this).val();
    if (valor.includes('@') && valor.split('@')[1]?.includes('.')) {
      setTimeout(() => {
        $('#nascimento').focus();
      }, 10);
    }
  });

  // TODO: limitar ano a 4 dígitos no campo de data (ver "Limitações conhecidas" no README)

  // Filtro de pesquisa na tabela de candidatos.
  $("#search").on("keyup", function () {
    var value = $(this).val().toLowerCase();
    $("#candidatos tbody tr").filter(function () {
      $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
    });
  });
});

//! Pra corrigir aviso de acessibilidade do Bootstrap ao fechar o modal
//! (remove o foco do botão antes do aria-hidden ser aplicado)
const modalCandidatoEl = document.getElementById('candidatoModal');

if (modalCandidatoEl) {
  modalCandidatoEl.addEventListener('hide.bs.modal', () => {
    if (document.activeElement) {
      document.activeElement.blur();
    }
    modalCandidatoEl.inert = true;
  });

  modalCandidatoEl.addEventListener('show.bs.modal', () => {
    modalCandidatoEl.inert = false;
  });
}