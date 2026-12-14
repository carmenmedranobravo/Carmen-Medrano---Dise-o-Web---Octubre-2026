const alumnos = [
    { nombre: 'Pepe', faltas: 2 },
    { nombre: 'Juan', faltas: 1 },
    { nombre: 'Maria', faltas: 26 }
]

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