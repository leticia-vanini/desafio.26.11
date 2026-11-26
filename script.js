function buscarPersonagem() {
    // 1. Pega o valor digitado e remove espaços extras nas pontas
    const nome = document.getElementById('personagem').value.trim();

    if (nome === "") {
        alert("Por favor, digite o nome de um personagem!");
        return;
    }

    // 2. Monta a URL da API filtrando pelo nome
    const url = `https://dragonball-api.com/api/characters?name=${nome}`;

    // 3. Faz a requisição (igual ao modelo ViaCEP)
    fetch(url)
        .then(response => response.json())
        .then(dados => {
            // A API retorna um array. Se estiver vazio, o personagem não foi encontrado
            if (dados.length === 0) {
                alert("Personagem não encontrado! Verifique a ortografia (ex: Goku, Vegeta, Gohan).");
                limparCampos();
                return;
            }

            // Pega o primeiro personagem encontrado na lista
            const personagem = dados[0];

            // 4. Preenche os inputs com os atributos exatos da API
            document.getElementById('gender').value = personagem.gender;
            document.getElementById('ki').value = personagem.ki;
            document.getElementById('maxKi').value = personagem.maxKi;
            document.getElementById('race').value = personagem.race;
            document.getElementById('affiliation').value = personagem.affiliation;

            // 5. Exibe a imagem na tag <img>
            const imgTag = document.getElementById('imagemPersonagem');
            imgTag.src = personagem.image;
            imgTag.style.display = "block";
        })
        .catch(erro => {
            console.error("Erro na requisição:", erro);
            alert("Erro ao consultar a API do Dragon Ball.");
        });
}

function limparCampos() {
    document.getElementById('gender').value = "";
    document.getElementById('ki').value = "";
    document.getElementById('maxKi').value = "";
    document.getElementById('race').value = "";
    document.getElementById('affiliation').value = "";
    
    const imgTag = document.getElementById('imagemPersonagem');
    imgTag.src = "";
    imgTag.style.display = "none";
}  