//*ler do local storage aqui
// ! [ABC] Apaguei o array hard-coded de candidatos e adicionei a função para ler do local storage, caso exista, para manter os dados persistentes entre as sessões do usuário.
//! Apagar o tratamento do local storage, pois agora ele está sendo feito no arquivo storage.js
// let candidatos = [
//     { id: "1", cpf: "42604610876", nome: "Lucas Vieira Dias", celular: "11957770782", email: "lvdias98@gmail.com", sexo: "Masculino", nascimento: "01/12/1998", skills: { html: true, css: true, js: true } },
//     { id: "2", cpf: "42604610876", nome: "Nelson Santana", celular: "11957770782", email: "lvdias98@gmail.com", sexo: "Masculino", nascimento: "01/12/1998", skills: { html: true, css: true, js: true } },
// ];

const STORAGE_KEY = 'candidatos';

// ! [ABC] Adicionei a função para ler do local storage, caso exista, para manter os dados persistentes entre as sessões do usuário.
const CANDIDATOS_INICIAIS = [
    { id: "1", cpf: "42604610876", nome: "Lucas Vieira Dias", celular: "11957770782", email: "lvdias98@gmail.com", sexo: "Masculino", nascimento: "01/12/1998", skills: { html: true, css: true, js: true } },
    { id: "2", cpf: "08671651441", nome: "Nelson Santana", celular: "11988776655", email: "nelson.santana@email.com", sexo: "Masculino", nascimento: "01/12/1996", skills: { html: true, css: false, js: true } },
    { id: "3", cpf: "08575406701", nome: "Marcia Moreira", celular: "11911977219", email: "marcia13moreira@gmail.com", sexo: "Feminino", nascimento: "01/06/1981", skills: { html: true, css: true, js: false } }
];

function getCandidatos() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            return JSON.parse(raw);
        }
        //! Primeira vez: storage vazio. Popular com os iniciais.
        salvarCandidatos(CANDIDATOS_INICIAIS);
        return CANDIDATOS_INICIAIS;
    } catch (e) {
        console.error('Erro ao ler localStorage', e);
        return [];
    }
}

function salvarCandidatos(lista) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    } catch (e) {
        console.error('Erro ao salvar localStorage:', e);
    }
}

//! [ABC] Para remover um candidato pelo id e peristir a lista atualizada sem esse id
function removerCandidato(id) {
    const lista = getCandidatos().filter(c => c.id != id);
    salvarCandidatos(lista);
}