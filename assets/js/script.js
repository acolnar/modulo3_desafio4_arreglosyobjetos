//PROPIEDADES EN VENTA

const propiedades_venta = [
    {
        nombre: "Departamento 2 habitaciones 2 baños",
        src: "assets/img/depto_01.jpg",
        description: "Este departamento esta ubicacion en una ubicacion privilegiada cerca a supermercado, transporte publicos y parques",
        ubicacion: "Calle 1, Macul, RM",
        habitaciones: 4,
        banos: 4,
        costo: 5000,
        smoke: false,
        pets: false,
    },
    {
        nombre: "Departamento 2 habitaciones 2 baños",
        src: "assets/img/depto_02.jpg",
        description: "Este departamento esta ubicacion en una ubicacion privilegiada cerca a supermercado, transporte publicos y parques",
        ubicacion: "Calle 1, Macul, RM",
        habitaciones: 2,
        banos: 1,
        costo: 1200,
        smoke: true,
        pets: true,
    },
    {
        nombre: "Departamento 2 habitaciones 2 baños",
        src: "assets/img/depto_03.jpg",
        description: "Este departamento esta ubicacion en una ubicacion privilegiada cerca a supermercado, transporte publicos y parques",
        ubicacion: "Calle 1, Macul, RM",
        habitaciones: 3,
        banos: 3,
        costo: 4500,
        smoke: false,
        pets: true,
    },
    {
        nombre: "Departamento 2 habitaciones 2 baños",
        src: "assets/img/depto_03.jpg",
        description: "Este departamento esta ubicacion en una ubicacion privilegiada cerca a supermercado, transporte publicos y parques",
        ubicacion: "Calle 1, Macul, RM",
        habitaciones: 5,
        banos: 3,
        costo: 3800,
        smoke: true,
        pets: true,
    },
];

//PROPIEDADES EN ALQUILER

const propiedades_alquiler = [
    {
        nombre: "Departamento 2 habitaciones 2 baños",
        src: "assets/img/depto_04.jpg",
        description: "Este departamento esta ubicacion en una ubicacion privilegiada cerca a supermercado, transporte publicos y parques",
        ubicacion: "Calle 1, Macul, RM",
        habitaciones: 2,
        banos: 2,
        costo: 2000,
        smoke: false,
        pets: true,
    },
    {
        nombre: "Departamento 2 habitaciones 2 baños",
        src: "assets/img/depto_05.jpg",
        description: "Este departamento esta ubicacion en una ubicacion privilegiada cerca a supermercado, transporte publicos y parques",
        ubicacion: "Calle 1, Macul, RM",
        habitaciones: 3,
        banos: 3,
        costo: 2500,
        smoke: true,
        pets: true,
    },
    {
        nombre: "Departamento 2 habitaciones 2 baños",
        src: "assets/img/depto_06.jpg",
        description: "Este departamento esta ubicacion en una ubicacion privilegiada cerca a supermercado, transporte publicos y parques",
        ubicacion: "Calle 1, Macul, RM",
        habitaciones: 2,
        banos: 2,
        costo: 2200,
        smoke: false,
        pets: false,
    },
    {
        nombre: "Departamento 2 habitaciones 2 baños",
        src: "assets/img/depto_06.jpg",
        description: "Este departamento esta ubicacion en una ubicacion privilegiada cerca a supermercado, transporte publicos y parques",
        ubicacion: "Calle 1, Macul, RM",
        habitaciones: 1,
        banos: 1,
        costo: 1700,
        smoke: false,
        pets: true,
    },
];

//FUNCION PARA CREAR CARDS

function generarPropiedades(propiedades, contenedor, limite = propiedades.length){
    let html = "";

    for(let i = 0; i < limite; i++){
        const propiedad = propiedades[i];

        let textoSmoke = "";
        let textoPets = "";

        if(propiedad.smoke){
            textoSmoke = `<p class="permitido"><i class="fa-solid fa-smoking"></i> Permitido fumar</p>`;
        } else {
            textoSmoke = `<p class="prohibido"><i class="fa-solid fa-ban"></i> No se permite fumar</p>`
        }

        if(propiedad.pets){
            textoPets = `<p class="permitido"><i class="fa-solid fa-paw"></i> Mascotas permitidad</p>`;
        } else {
            textoPets = `<p class="prohibido"><i class="fa-solid fa-ban"></i> No se permiten mascotas</p>`
        }

        html += `
        <article class="card">
            <img src="${propiedad.src}" alt="${propiedad.nombre}" class="card-img"/>
            <div class="card-body">
                <h3>${propiedad.nombre}</h3>
                <p>${propiedad.description}</p>
                <p><i class="fa-solid fa-location-dot"></i> ${propiedad.ubicacion}</p>
                <p>
                    <i class="fa-solid fa-bed"></i> ${propiedad.habitaciones} Habitaciones | 
                    <i class="fa-solid fa-bath"></i> ${propiedad.banos} Baños
                </p>
                <p class="precio">$${propiedad.costo}</p>
                ${textoSmoke}
                ${textoPets}
            </div>
        </article>
        `;
    }

    contenedor.innerHTML = html;
}

//Render segun la pagina

//index.html
const ventaContainer = document.getElementById("venta-container");
const alquilerContainer = document.getElementById("alquiler-container");

if(ventaContainer){
    generarPropiedades(propiedades_venta, ventaContainer, 3);
}

if (alquilerContainer){
    generarPropiedades(propiedades_alquiler, alquilerContainer, 3);
}

//Propiedades_venta.html
const ventaTodas = document.getElementById("venta-todas");

if(ventaTodas){
    generarPropiedades(propiedades_venta, ventaTodas);
}

//Propiedades_alquiler.html
const alquilerTodas = document.getElementById("alquiler-todas");

if(alquilerTodas){
    generarPropiedades(propiedades_alquiler, alquilerTodas);
}