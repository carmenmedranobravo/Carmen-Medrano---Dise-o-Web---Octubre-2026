/* <!-- hacer filtros para mostrar -->

const alumnos = [
    { nombre: 'Pepe', faltas: 2 },
    { nombre: 'Juan', faltas: 1 },
    { nombre: 'Maria', faltas: 26 }
]

let alumnosFilter = alumnos.filter((alumno) => {return alumno.faltas < 3})
let studentsList = document.getElementById('student-list')
let filterButton = document.getElementById('filter')

window.addEventListener('load', () => {
    alumnos.forEach((alumno) => {
        let alumnoLi = document.createElement('li')
        alumnoLi.innerHTML = `
            <h3>${alumno.nombre}</h3>
            <span>Faltas: ${alumno.faltas}</span>
        `
        studentsList.appendChild(alumnoLi)
    })
})

console.log(alumnosFilter)

filterButton.addEventListener('click',() => {
    studentsList.innerHTML = ''

     alumnosFilter.forEach((alumno) => {
        let alumnoLi = document.createElement('li')
        alumnoLi.innerHTML = `
            <h3>${alumno.nombre}</h3>
            <span>Faltas: ${alumno.faltas}</span>
        `
        studentsList.appendChild(alumnoLi)
    })
})*/


let imageInput = document.getElementById('image-url') 
let uploadButton = document.getElementById('upload')
let galleryGrid = document.getElementById('gallery-grid') 

//let gallery = JSON.parse(localStorage.getItem('saved-gallery')) || [] -> Hace lo mismo que lo de abajo pero mas corto

let gallery = JSON.parse(localStorage.getItem('saved-gallery')) ? JSON.parse(localStorage.getItem('saved-gallery')) : []
createGallery()


uploadButton.addEventListener('click', (e)=> {
    e.preventDefault()
    if (imageInput.value != ''){
        gallery.push(imageInput.value)
        localStorage.setItem('saved-gallery', JSON.stringify(gallery))
        createGallery()
    }else{
        alert('Eres bobo o qué?')
    }
})
console.log(gallery)
function createGallery(){
    galleryGrid.innerHTML = ''
    gallery.forEach((image) => {
        let newImage = document.createElement('li')
        newImage.classList.add('gallery-grid__image')
        newImage.innerHTML = `
            <img src="${image}"> 
        `
        galleryGrid.appendChild(newImage)
    })
}