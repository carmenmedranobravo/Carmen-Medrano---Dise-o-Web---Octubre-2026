const characterContainer = document.getElementById('characters-grid')

fetch('https://hp-api.onrender.com/api/characters') //pedimos la pizza
.then(response => response.json()) // se prepara la pizza
.then(data => { // la tenemos y hacemos con ella lo que queramos
    data.forEach(character => {
        let newCharacter = document.createElement('li')
        newCharacter.classList.add('characters-grid__character')
        newCharacter.innerHTML = `
        <img src="${character.image}">
        <h3>${character.name}</h3>
        <span>${character.house}</span>`

        characterContainer.appendChild(newCharacter)
    })
})
.catch(error => console.error(error))