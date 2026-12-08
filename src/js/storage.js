//*ler do local storage aqui

const STORAGE_KEY = 'candidatos';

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
        //* Primeira vez: storage vazio. Popular com os iniciais.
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

function removerCandidato(id) {
    const lista = getCandidatos().filter(c => c.id != id);
    salvarCandidatos(lista);
}