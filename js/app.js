let amigos = [];

function adicionar()
{
    let nome = document.getElementById(`nome-amigo`);
    let listaAmigo = document.getElementById(`lista-amigos`);
    if (nome.value == ``)
        {
            alert(`Erro! O campo está vazio!`);
        } else if (amigos.includes(nome.value))
            {
                alert(`Você já inseriu ${nome.value} na lista!`);
            } else
                {
                    amigos.push(nome.value);

                    if (listaAmigo.textContent == ``)
                    {
                        listaAmigo.textContent = nome.value;
                    } else
                        {
                            listaAmigo.textContent += `, ${nome.value}`;
                        }

                nome.value = ``;
                }

}

function sortear()
{
    embaralha(amigos);

    let listaSorteio = document.getElementById(`lista-sorteio`);

        if (amigos.length < 3)
    {
        alert(`Erro! Você precisa incluir mais participantes!`)
    } else
        {
            for (let i = 0; i < amigos.length; i++)
            {
                if(i == amigos.length - 1)
                {
                    listaSorteio.innerHTML += amigos[i] + `--> ${amigos[0]}<br>`;
                }else
                listaSorteio.innerHTML += amigos[i] + `--> ${amigos[i + 1]}<br>`;
            }
        }
}

function embaralha(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        [lista[indice - 1], lista[indiceAleatorio]] = 
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function reiniciar()
{
    amigos = [];
    document.getElementById(`lista-amigos`).innerHTML = ``;
    document.getElementById(`lista-sorteio`).innerHTML = ``;
}