function videoPlay(id) {
    const urlSecreta = 'https://platziultrasecretamasquelanazi.com/' + id
    console.log('Se está reproduciendo desde la url ' + urlSecreta)
}

function videoStop(id) {
    const urlSecreta = 'https://platziultrasecretamasquelanazi.com/' + id
    console.log('Pausamos la url ' + urlSecreta)
}

/* export*/ class PlatziClass {
    constructor({
        name,
        videoID,
    }) {
        this.name = name;
        this.videoID = videoID;
    }

    reproducir() {
        videoPlay(this.videoID)
    }

    pausar() {
        videoStop(this.videoID)
    }
}

class Course {
    constructor({
        name,
        classes = [],
        isFree = false,
        lang = 'spanish'
    }) {
        this._name = name
        this.classes = classes
        this.isFree = isFree
        this.lang = lang
    }

    get name() {
        return this._name
    }

    set name(nuevoNombre) {
        if(nuevoNombre === 'Curso Malo') {
            console.error('Wey... no')
        } else {
            this._name = nuevoNombre
        }
    }
}

const CursoProgBasica = new Course({
    name: 'Curso Gratis de Programación Básica',
    isFree: true,
})

const cursoDefHTML = new Course({
    name: 'Curso Definitivo de HTML y CSS',
})

const cursoPractHTML = new Course({
    name: 'Curso Práctico de HTML y CSS',
    lang: 'english',
})

class LearningPath {
    constructor({
        name,
        courses = [],
    }) {
        this._name = name
        this.courses = courses
    }

    get name() {
        return this._name
    }

    set name(nuevoNombre) {
        if(nuevoNombre === 'Curso Malo de Programación Básica') {
            console.error('Wey... no')
        } else {
            this._name = nuevoNombre
        }
    }
}

const escuelaWeb = new LearningPath({
    name: 'Escuela de Desarrollo Web',
    courses: [
        CursoProgBasica,
        cursoDefHTML,
        cursoPractHTML,
        'Curso de Responsive Design',
        'Curso de Sistema de Diseño'
    ],
})

const escuelaData = new LearningPath({
    name: 'Escuela de Data Science',
    courses: [
        CursoProgBasica,
        'Curso DataBusiness',
        'Curso Dataviz',
        'Curso de Tableau',
    ],
})

const escuelaVgs = new LearningPath({
    name: 'Escuela de Videojuegos',
    courses: [
        CursoProgBasica,
        'Curso Introducción a la Producción de Vsg',
        'Curso de Unreal Engine',
        'Curso de Unity en 3D',
    ],
})

const juan1 = {
    name: 'JuanDc',
    username: 'juandc',
    points: 100,
    socialMedia: {
        twitter: 'fjuandc',
        instagram: 'fjuandc',
        facebook: undefined,
    },

    approvedCourses: [
        'Curso Definitivo de HTML y CS',
        'Curso Práctico de HTML y CS',
    ],

    learningPaths: [
        {
            name: 'Escuela de Desarrollo Web',
            courses: [
                'Curso Definitivo de HTML y CSS',
                'Curso Práctico de HTML y CSS',
                'Curso de Responsive Design',
                'Curso de Sistemas de Diseño'
            ],
        },

        {
            name: 'Escuela de Videojuegos',
            courses: [
                'Curso Introducción a la Producción de Vsg',
                'Curso de Unreal Engine',
                'Curso de Unity en 3D',
            ],
        },
    ],
}

const miguel1 = {
    name: 'Miguel',
    username: 'miguelitofeliz',
    points: 1000,
    socialMedia: {
        twitter: 'miguelitofeliz',
        instagram: 'miguelito_feliz',
        facebook: undefined,
    },

    approvedCourses: [
        'Curso DataBusiness',
        'Curso Dataviz',
    ],

    learningPaths: [
        {
            name: 'Escuela de Desarrollo Web',
            courses: [
                'Curso Definitivo de HTML y CSS',
                'Curso Práctico de HTML y CSS',
                'Curso de Responsive Design',
                'Curso de Sistema de Diseño'
            ],
        },

        {
            name: 'Escuela de Data Science',
            courses: [
                'Curso DataBusiness',
                'Curso Dataviz',
                'Curso de Tableau',
            ],
        },
    ],
}

class Student {
    constructor({
        name,
        email,
        username,
        twitter = undefined,
        instagram,
        facebook = undefined,
        approvedCourses = [],
        learningPaths = [],
    }) {
        this.name = name
        this.email = email
        this.username = username
        this.socialMedia = {
            twitter,
            instagram,
            facebook
        };
        this.approvedCourses = approvedCourses
        this.learningPaths = learningPaths
    }

    publicarComentario(commentContent) {
        const comment = new Comment({
            content: commentContent,
            studentName: this.name,
        })

        comment.publicar()
    }
}

class FreeStudent extends Student {
    constructor(props) {
        super(props)
    }

    approveCourse(newCourse) {
        if(newCourse.isFree) {
            this.approvedCourses.push(newCourse)
        } else {
            console.warn('Lo sentimos, ' + this.name + ', solo puedes tomar cursos abiertos.')
        }
    }
}

class BasicStudent extends Student {
    constructor(props) {
        super(props)
    }

    approveCourse(newCourse) {
        if(newCourse.lang !== 'english') {
            this.approvedCourses.push(newCourse)
        } else {
            console.warn('Lo sentimos, ' + this.name + ', no puedes tomar cursos en inglés.')
        }
    }
}

class ExpertStudent extends Student {
    constructor(props) {
        super(props)
    }

    approveCourse(newCourse) {
        this.approvedCourses.push(newCourse)
    }
}

class TeacherStudent extends Student {
    constructor(props) {
        super(props)
    }

    approveCourse(newCourse) {
        this.approvedCourses.push(newCourse)
    }

    publicarComentario(commentContent) {
        const comment = new Comment({
            content: commentContent,
            studentName: this.name,
            studentRole: 'profesor'
        })

        comment.publicar()
    }
}

const juan = new FreeStudent({
    name: 'JuanDC',
    username: 'juandc',
    email: 'juanito@juanito.com',
    twitter: 'fjuandc',
    learningPaths: [
        escuelaWeb,
        escuelaVgs
    ],
})

const miguel = new BasicStudent({
    name: 'Miguel',
    username: 'miguelitofeliz',
    email: 'miguelito@juanito.com',
    twitter: 'miguelito_feliz',
    learningPaths: [
        escuelaWeb,
        escuelaData
    ],
})

const freddy = new TeacherStudent({
    name: 'Freddy Vega',
    username: 'freddier',
    email: 'f@gep.com',
    twitter: 'freddiervega',
})

class Comment {
    constructor({
        content,
        studentName,
        studentRole = 'estudiante'
    }) {
        this.content = content
        this.studentName = studentName
        this.studentRole = studentRole
        this.likes = 0
    }

    publicar() {
        console.log(this.studentName + ' (' + this.studentRole + ')')
        console.log(this.likes + ' likes')
        console.log(this.content)
    }
}
