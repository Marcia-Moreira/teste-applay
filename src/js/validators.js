//* Validações puras — recebem dados, retornam boolean ou mensagem (objetos).
//* Não acessam DOM, não acessam localStorage. Testáveis isoladamente.

//! Validações serão implementadas na branch feat/validacao-formulario

// * 1- Validar CPF: com 11 dígitos + algoritmo dos dígitos verificadores (módulo 11).
function validarCPF(cpf) {
    const digitos = cpf.replace(/\D/g, ''); //! Remove caracteres não numéricos
    if (digitos.length !== 11) return false;
    // * Rejeita as sequências repetidas (111.111.111-11)
    if (/^(\d)\1{10}$/.test(digitos)) return false;

    let soma = 0;
    for (let i = 0; i < 9; i++) soma += parseInt(digitos[i]) * (10 - i);
    let resto = (soma * 10) % 11;
    if (resto === 10) resto = 0;
    if (resto !== parseInt(digitos[9])) return false;

    soma = 0;
    for (let i = 0; i < 10; i++) soma += parseInt(digitos[i]) * (11 - i);
    resto = (soma * 10) % 11;
    if (resto === 10) resto = 0;
    if (resto !== parseInt(digitos[10])) return false;

    return true;
}

// * 2- Validar nome completo: mínimo de duas palavras (nome espaço e sobrenome)
function nomeCompleto(nome) {
    const partes = nome.trim().split(/\s+/);
    return partes.length >= 2 && partes.every(p => p.length > 0);
}

// * PLUS - Validação REGEX para e-mail
function emailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// * 3- Calcular idade: data formato YYYY-MM-DD (input type=date)
function calcularIdade(dataNascimento) {
    if (!dataNascimento) return 0;
    
    // const [ano, mes, dia] = dataNascimento.split('-').map(Number);
    // Aceita "YYY-MM-DD" (input date) ou "DD/MM/YYYY" (após conversão)
    let ano, mes, dia;
    if (dataNascimento.includes('/')) {
        [dia, mes, ano] = dataNascimento.split('/').map(Number);
    } else {
        [ano, mes, dia] = dataNascimento.split('-').map(Number);
    }

    const hoje = new Date();
    let idade = hoje.getFullYear() - ano;
    const mesAtual = hoje.getMonth() + 1;
    const diaAtual = hoje.getDate();
    // Desconta 1 ano se ainda não fez aniversário no ano atual
    if (mesAtual < mes || (mesAtual === mes && diaAtual < dia)) idade--;
    return idade;
}

// * 4- Verificar Habilidades: ao menos uma deve ser marcada!
function temHabilidade(skills) {
    return skills.html || skills.css || skills.js;
}

// * 5- Verificar CPF único na lista: ignorando o próprio em caso de edição (id).
function cpfUnico(cpf, listaCandidatos, idAtual) {
    const digitos = cpf.replace(/\D/g, '');
    return !listaCandidatos.some(c =>
        c.cpf.replace(/\D/g, '') === digitos && c.id != idAtual
    );
}

// * 6- Organiza as validações. Retorna válidos ou inválidos, com mensagens de erro.
function validarFormulario(dados, listaCandidatos) {
    const erros = [];

    if (!dados.cpf || !dados.nome || !dados.celular || !dados.email || !dados.nascimento) {
        erros.push('Todos os campos são obrigatórios.');
    }
    if (dados.cpf && !validarCPF(dados.cpf)) {
        erros.push('CPF inválido!');
    }
    if (dados.cpf && validarCPF(dados.cpf) && !cpfUnico(dados.cpf, listaCandidatos, dados.id)) {
        erros.push('CPF já cadastrado!');
    }
    if (dados.nome && !nomeCompleto(dados.nome)) {
        erros.push('Informe nome e sobrenome.');
    }
    if (dados.email && !emailValido(dados.email)) {
        erros.push('E-mail inválido!');
    }
    if (dados.nascimento && calcularIdade(dados.nascimento) < 16) {
        erros.push('Atenção: Candidato deve ter mais de 16 anos.');
    }
    if (!temHabilidade(dados.skills)) {
        erros.push('Selecione ao menos uma habilidade.');
    }

    return { valido: erros.length === 0, erros };
}

// * 7 - Plus: Validar e-mail=> formato correto, com @ e domínio válido.

// * 8 - Plus: Validar celular=> formato correto, com DDD e número válido.

// * 9 - Plus: Validar data de nascimento=> formato correto, com dia, mês e ano válidos.
