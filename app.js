class AdministradorUsuarios {
    constructor(url) {
        this.url = url;
        this.usuarios = [];
        this._cargarDatos();
    }
    _cargarDatos() {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', this.url, true);
        xhr.onload = () => {
            if (xhr.status === 200) {
                this.usuarios = JSON.parse(xhr.responseText);
                console.log('Datos cargados:', this.usuarios);
            }
        };
        xhr.send();
    }
    _buscarPorNombre(nombre) {
        return this.usuarios.find(u => u.name.toLowerCase() === nombre.toLowerCase());
    }
    
    listarNombres() {
        this.usuarios.forEach(u => console.log(u.name));
    }

    mostrarInfoBasica() {
        const nombre = prompt('Nombre del usuario:');
        const usuario = this._buscarPorNombre(nombre);
        if (!usuario) return console.log('Usuario no encontrado');
            console.log('Usuario:', usuario.name);
            console.log('Email:', usuario.email);
        }
    mostrarDirecciones() {
        const nombre = prompt('Nombre del usuario:');
        const usuario = this._buscarPorNombre(nombre);
        if (!usuario) return console.log('Usuario no encontrado');
        console.log('Direcciones del usuario:', usuario.address);
    }
    mostrarInfoAvanzada() {
        const nombre = prompt('Nombre del usuario:');
        const usuario = this._buscarPorNombre(nombre);
        if (!usuario) return console.log('Usuario no encontrado');
        console.log('Telefono:', usuario.phone);
        console.log('Sitio web:', usuario.website);
        console.log('Compañia:', usuario.company);
    }
    listarCompanias() {
        this.usuarios.forEach(u => {
            console.log('Compania:' +u.company.name, '| Frase clave:', u.company.catchPhrase);
        });          
    }
    listarNombresOrdenados() {
        const Ordenados = this.usuarios.map(u => u.name).sort();
        Ordenados.forEach(n => console.log(n));
    }
}
    const admin = new AdministradorUsuarios('https://jsonplaceholder.typicode.com/users');

    document.getElementById('btnNombres').addEventListener('click', () => admin.listarNombres());
    document.getElementById('btnBasico').addEventListener('click', () => admin.mostrarInfoBasica());
    document.getElementById('btnDireccion').addEventListener('click', () => admin.mostrarDirecciones());
    document.getElementById('btnAvanzada').addEventListener('click', () => admin.mostrarInfoAvanzada());
    document.getElementById('btnCompanias').addEventListener('click', () => admin.listarCompanias());
    document.getElementById('btnOrdenados').addEventListener('click', () => admin.listarNombresOrdenados());
