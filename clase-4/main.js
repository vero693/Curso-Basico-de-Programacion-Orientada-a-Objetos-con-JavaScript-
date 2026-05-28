const natalia = {
    name: 'Natalia',
    age: 20,
    cursosAprobados: [
        'Curso Definitivo de HTML y CSS',
        'Curso Práctico de HTML y CSS',
    ],

    aprobarCurso(nuevoCurso) {
        this.cursosAprobados.push(nuevoCurso)
    },
}

// Hacer que Natalia apruebe otro curso
natalia.cursosAprobados.push('Curso de Responsive Design')

function Student(name, age, cursosAprobados) {
    this.name = name
    this.age = age
    this.cursosAprobados = cursosAprobados
    // this.aprobarCurso = function (nuevoCurso) {
    //     this.aprobarCurso(nuevoCurso);
    // }
}

Student.prototype.aprobarCurso = function (nuevoCurso) {
    this.cursosAprobados.push(nuevoCurso)
}

const juanita = new Student(
    'Juanita Alejandra',
    15,
    [
        'Curso de Introducción a los Videojuegos',
        'Curso de Creación de Personajes'
    ]
)

// Prototipos con la sintaxis de clases
class Student2 {
    constructor({
        name,
        age,
        cursosAprobados = [],
        email,
    }) {
        this.name = name;
        this.age = age;
        this.cursosAprobados = cursosAprobados
        this.email = email
    }

    aprobarCurso(nuevoCurso) {
        this.cursosAprobados.push(nuevoCurso)
    }
}

const miguel = new Student2({
    email: 'miguelito@platzi.com',
    age: 28,
    name: 'Miguel',
})