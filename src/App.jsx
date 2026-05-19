import React, { useState } from 'react';
import { Menu, X, Search, Calendar, Trophy, Users, Phone, Home, Shield, ChevronRight, MapPin, Clock, Mail, Lock, LogOut } from 'lucide-react';

// --- MOCK DATA ---

const clubesData = [
    { nombre: "Avaroa", logo: "/logos/avaroa.png" },
    { nombre: "Bush Vinto", logo: "/logos/bush-vinto.png" },
    { nombre: "Peñarol", logo: "/logos/peñarol.png" },
    { nombre: "Bush Vinto Junior", logo: "/logos/bush-vinto-junior.png" },
    { nombre: "Millonarios", logo: "/logos/millonarios.png" },
    { nombre: "Amanecer", logo: "/logos/amanecer.png" },
    { nombre: "J Yana", logo: "/logos/j-yana.png" },
    { nombre: "The Strongest", logo: "/logos/the-strongest.png" },
    { nombre: "Olimpic", logo: "/logos/olimpic.png" },
    { nombre: "Deportivo Kali", logo: "/logos/deportivo-kali.png" }
];

const tablaData = [
    { equipo: "Avaroa", pts: 25, pj: 10, pg: 8, pe: 1, pp: 1, dg: 15 },
    { equipo: "Bush Vinto", pts: 22, pj: 10, pg: 7, pe: 1, pp: 2, dg: 10 },
    { equipo: "Peñarol", pts: 20, pj: 10, pg: 6, pe: 2, pp: 2, dg: 8 },
    { equipo: "Bush Vinto Junior", pts: 18, pj: 10, pg: 5, pe: 3, pp: 2, dg: 5 },
    { equipo: "Millonarios", pts: 15, pj: 10, pg: 4, pe: 3, pp: 3, dg: 2 },
    { equipo: "Amanecer", pts: 12, pj: 10, pg: 3, pe: 3, pp: 4, dg: -2 },
    { equipo: "J Yana", pts: 10, pj: 10, pg: 3, pe: 1, pp: 6, dg: -5 },
    { equipo: "The Strongest", pts: 8, pj: 10, pg: 2, pe: 2, pp: 6, dg: -8 },
    { equipo: "Olimpic", pts: 5, pj: 10, pg: 1, pe: 2, pp: 7, dg: -12 },
    { equipo: "Deportivo Kali", pts: 3, pj: 10, pg: 1, pe: 0, pp: 9, dg: -17 }
];

const fixtureData = [
    { fecha: "2025-12-01", hora: "15:00", equipoA: "Avaroa", equipoB: "Bush Vinto" },
    { fecha: "2025-12-01", hora: "17:00", equipoA: "Peñarol", equipoB: "Bush Vinto Junior" },
    { fecha: "2025-12-02", hora: "15:00", equipoA: "Millonarios", equipoB: "Amanecer" },
    { fecha: "2025-12-02", hora: "17:00", equipoA: "J Yana", equipoB: "The Strongest" },
    { fecha: "2025-12-03", hora: "15:00", equipoA: "Olimpic", equipoB: "Deportivo Kali" }
];

const jugadoresData = [
    {
        id: "1111",
        nombre: "Juan Pérez",
        equipoActual: "Avaroa",
        foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Juan",
        historial: [
            { año: 2023, equipo: "Bush Vinto" },
            { año: 2024, equipo: "Avaroa" }
        ]
    },
    {
        id: "2222",
        nombre: "Carlos Mamani",
        equipoActual: "Bush Vinto",
        foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos",
        historial: [
            { año: 2024, equipo: "Bush Vinto" }
        ]
    },
    {
        id: "3333",
        nombre: "Luis Fernández",
        equipoActual: "Peñarol",
        foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Luis",
        historial: [
            { año: 2022, equipo: "Amanecer" },
            { año: 2023, equipo: "Peñarol" }
        ]
    },
    {
        id: "4444",
        nombre: "Marcelo Garron Otalora",
        equipoActual: "Sixers",
        foto: "/jugadores/marcelo-garron-otalora.jpg",
        historial: [
            { año: 2024, equipo: "Amanecer" },
            { año: 2025, equipo: "Sixers" }
        ]
    },
    {
        id: "5555",
        nombre: "Brayan Vargas Zeballos",
        equipoActual: "Sixers",
        foto: "/jugadores/brayan-vargas-zeballos.jpg",
        historial: [
            { año: 2023, equipo: "The Strongest" },
            { año: 2024, equipo: "The Strongest" },
            { año: 2025, equipo: "Sixers" }
        ]
    },
    {
        id: "6666",
        nombre: "Gabriel Choque",
        equipoActual: "Amanecer",
        foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Gabriel",
        historial: [
            { año: 2024, equipo: "Amanecer" }
        ]
    },
    {
        id: "7777",
        nombre: "Miguel Ángel",
        equipoActual: "J Yana",
        foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Miguel",
        historial: [
            { año: 2022, equipo: "Olimpic" },
            { año: 2024, equipo: "J Yana" }
        ]
    },
    {
        id: "8888",
        nombre: "Roberto Carlos",
        equipoActual: "The Strongest",
        foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Roberto",
        historial: [
            { año: 2024, equipo: "The Strongest" }
        ]
    },
    {
        id: "9999",
        nombre: "Diego Maradona",
        equipoActual: "Olimpic",
        foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Diego",
        historial: [
            { año: 2023, equipo: "Deportivo Kali" },
            { año: 2024, equipo: "Olimpic" }
        ]
    },
    {
        id: "1010",
        nombre: "Lionel Messi",
        equipoActual: "Deportivo Kali",
        foto: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lionel",
        historial: [
            { año: 2024, equipo: "Deportivo Kali" }
        ]
    }
];

// --- COMPONENTS ---

const Navbar = ({ activeTab, setActiveTab }) => {
    const [isOpen, setIsOpen] = useState(false);

    const menuItems = [
        { id: 'inicio', label: 'Inicio', icon: <Home size={20} /> },
        { id: 'clubes', label: 'Clubes', icon: <Shield size={20} /> },
        { id: 'fixture', label: 'Fixture', icon: <Calendar size={20} /> },
        { id: 'tabla', label: 'Posiciones', icon: <Trophy size={20} /> },
        { id: 'institucional', label: 'Institucional', icon: <Users size={20} /> },
        { id: 'panel-equipo', label: 'Panel de Equipo', icon: <Users size={20} /> },
        { id: 'contacto', label: 'Contacto', icon: <Phone size={20} /> },
    ];

    return (
        <nav className="bg-green-800 text-white shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-24">
                    <div className="flex items-center cursor-pointer" onClick={() => setActiveTab('inicio')}>
                        <div className="bg-white rounded-full p-1 shadow-lg border-2 border-green-400 hover:scale-105 transition-transform duration-300">
                            <img
                                src="/logo-liga.png"
                                alt="Liga Vinto"
                                className="h-20 w-20 rounded-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {menuItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${activeTab === item.id
                                        ? 'bg-green-700 text-white'
                                        : 'text-green-100 hover:bg-green-600'
                                        }`}
                                >
                                    <span className="mr-2">{item.icon}</span>
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-green-100 hover:text-white hover:bg-green-600 focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-green-800 pb-4">
                    <div className="px-2 pt-2 space-y-1 sm:px-3">
                        {menuItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => {
                                    setActiveTab(item.id);
                                    setIsOpen(false);
                                }}
                                className={`flex items-center w-full px-3 py-3 rounded-md text-base font-medium ${activeTab === item.id
                                    ? 'bg-green-700 text-white'
                                    : 'text-green-100 hover:bg-green-600'
                                    }`}
                            >
                                <span className="mr-3">{item.icon}</span>
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

const Inicio = () => (
    <div className="animate-fade-in">
        <div className="relative bg-green-800 text-white py-24 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1522778119026-d647f0565c6a?auto=format&fit=crop&q=80')] bg-cover bg-center"></div>
            <div className="relative z-10">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
                    Liga de Fútbol Vinto
                </h1>
                <p className="text-xl md:text-2xl text-green-100 max-w-3xl mx-auto">
                    Pasión, disciplina y talento en el corazón de Cochabamba.
                </p>
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Nuestra Historia</h2>
                    <p className="text-lg text-gray-600 mb-4">
                        Fundada en 1965, la Liga de Fútbol Vinto ha sido el semillero de grandes talentos
                        y el punto de encuentro para las familias vinteñas. Promovemos el deporte sano
                        y la competencia leal.
                    </p>
                    <p className="text-lg text-gray-600">
                        Hoy en día, contamos con 60 clubes inscritos distribuidos en tres categorías:
                        Primeras de Honor, Primeras de Ascenso y Segundas de Ascenso, consolidándonos
                        como una de las ligas más importantes del valle bajo.
                    </p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-xl border-l-4 border-green-600">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Misión</h3>
                    <p className="text-gray-600 mb-6">
                        Fomentar la práctica del fútbol en Vinto, inculcando valores de respeto,
                        trabajo en equipo y superación personal en todos nuestros deportistas.
                    </p>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Visión</h3>
                    <p className="text-gray-600">
                        Ser la liga referente de Cochabamba por su organización, nivel competitivo
                        y aporte al desarrollo social de la comunidad.
                    </p>
                </div>
            </div>
        </div>
    </div>
);

const Clubes = ({ onClubClick }) => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-green-500 pb-2 inline-block">
            Clubes Afiliados
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {clubesData.map((club, index) => (
                <div
                    key={index}
                    onClick={() => club.nombre === 'J Yana' && onClubClick ? onClubClick(club.nombre) : null}
                    className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col items-center text-center group ${club.nombre === 'J Yana' ? 'cursor-pointer ring-2 ring-green-400 ring-offset-2' : ''}`}
                >
                    <div className="w-40 h-40 bg-gray-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-green-50 transition-colors overflow-hidden p-4">
                        <img
                            src={club.logo}
                            alt={club.nombre}
                            className="w-full h-full object-contain"
                        />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">{club.nombre}</h3>
                    <p className="text-sm text-gray-500 mt-2">Fundado en 1990</p>
                    {club.nombre === 'J Yana' && (
                        <span className="mt-4 text-green-600 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                            Ver Historia &rarr;
                        </span>
                    )}
                </div>
            ))}
        </div>
    </div>
);

const ClubJYana = ({ onBack }) => (
    <div className="animate-fade-in bg-white min-h-screen">
        {/* Hero Section */}
        <div className="relative h-[60vh] w-full overflow-hidden">
            <div className="absolute inset-0 bg-black/40 z-10"></div>
            <img
                src="/j-yana/j-yana-portada.jpg"
                alt="J Yana Portada"
                className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 z-20 p-8 md:p-16 bg-gradient-to-t from-black/80 to-transparent">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-end md:items-center gap-8">
                    <img
                        src="/j-yana/j-yana-logo.jpg"
                        alt="J Yana Logo"
                        className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-white shadow-2xl"
                    />
                    <div className="text-white mb-4">
                        <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-2">CLUB J YANA</h1>
                        <p className="text-xl md:text-2xl font-light opacity-90">Orgullo y Tradición Vinteña</p>
                    </div>
                </div>
            </div>
            <button
                onClick={onBack}
                className="absolute top-4 left-4 md:top-8 md:left-8 z-30 bg-white/20 backdrop-blur-md hover:bg-white/45 text-white px-4 py-1.5 md:px-6 md:py-2 rounded-full font-bold text-sm md:text-base transition-all flex items-center border border-white/30 shadow-lg"
            >
                &larr; Volver a Clubes
            </button>
        </div>

        {/* Article Content */}
        <div className="max-w-4xl mx-auto px-6 py-16 space-y-24">

            {/* Section 1: Origins */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="prose prose-lg text-gray-600">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6 border-l-4 border-green-600 pl-4">Nuestros Orígenes</h2>
                    <p className="mb-4">
                        Fundado en el corazón de Vinto, el Club J Yana nació de la pasión de un grupo de jóvenes
                        que soñaban con llevar el fútbol de su barrio a lo más alto. Lo que comenzó como
                        partidos amistosos en canchas de tierra, pronto se transformó en una institución
                        respetada.
                    </p>
                    <p>
                        El nombre "J Yana" evoca fuerza y misterio, una identidad que ha perdurado a través
                        de las décadas, convirtiéndose en sinónimo de garra y buen fútbol.
                    </p>
                </div>
                <div className="relative group">
                    <div className="absolute -inset-2 bg-green-200 rounded-lg rotate-3 group-hover:rotate-6 transition-transform"></div>
                    <img
                        src="/j-yana/1.jpg"
                        alt="Orígenes del Club"
                        className="relative rounded-lg shadow-xl w-full h-80 object-cover transform transition-transform group-hover:-translate-y-2"
                    />
                </div>
            </div>

            {/* Section 2: Golden Era */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 relative group">
                    <div className="absolute -inset-2 bg-yellow-200 rounded-lg -rotate-3 group-hover:-rotate-6 transition-transform"></div>
                    <img
                        src="/j-yana/2.jpg"
                        alt="Época Dorada"
                        className="relative rounded-lg shadow-xl w-full h-80 object-cover transform transition-transform group-hover:-translate-y-2"
                    />
                </div>
                <div className="order-1 md:order-2 prose prose-lg text-gray-600">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6 border-l-4 border-yellow-500 pl-4">La Época Dorada</h2>
                    <p className="mb-4">
                        Los años 90 marcaron un hito en nuestra historia. Con un equipo conformado casi
                        exclusivamente por talento local, J Yana dominó la liga, encadenando campeonatos
                        y ganándose el respeto de rivales en todo el valle bajo.
                    </p>
                    <p>
                        Fue una época de estadios llenos, donde la camiseta se defendía con el alma y cada
                        gol era una celebración comunitaria.
                    </p>
                </div>
            </div>

            {/* Section 3: Featured Image */}
            <div className="relative">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center">
                    <span className="px-3 bg-white text-lg font-medium text-gray-900">
                        Nuestra Pasión
                    </span>
                </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <img
                    src="/j-yana/3.jpg"
                    alt="Equipo Actual"
                    className="w-full h-64 sm:h-80 md:h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-8">
                    <p className="text-white text-xl font-medium">
                        "Más que un equipo, somos una familia que comparte un mismo sueño."
                    </p>
                </div>
            </div>

            {/* Section 4: The Future */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="prose prose-lg text-gray-600">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6 border-l-4 border-blue-600 pl-4">Mirando al Futuro</h2>
                    <p className="mb-4">
                        Hoy, J Yana sigue escribiendo su historia. Con una nueva generación de jugadores
                        y una directiva comprometida, buscamos no solo títulos, sino formar personas
                        íntegras a través del deporte.
                    </p>
                    <p>
                        El legado continúa, y cada fin de semana, cuando el balón rueda,
                        el espíritu de J Yana vuelve a cobrar vida en la cancha.
                    </p>
                </div>
                <div className="relative group">
                    <div className="absolute -inset-2 bg-blue-200 rounded-lg rotate-2 group-hover:rotate-4 transition-transform"></div>
                    <img
                        src="/j-yana/4.jpg"
                        alt="El Futuro"
                        className="relative rounded-lg shadow-xl w-full h-80 object-cover transform transition-transform group-hover:-translate-y-2"
                    />
                </div>
            </div>

        </div>
    </div>
);

const Fixture = () => {
    const getLogo = (teamName) => {
        const club = clubesData.find(c => c.nombre === teamName);
        return club ? club.logo : null;
    };

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-green-500 pb-2 inline-block">
                Próximos Partidos
            </h2>
            <div className="space-y-4">
                {fixtureData.map((match, index) => (
                    <div key={index} className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center border-l-4 border-green-500 gap-6">
                        <div className="flex flex-col md:flex-row items-center justify-between w-full border-b pb-4">
                            <div className="flex items-center text-gray-600">
                                <Calendar className="w-5 h-5 mr-2" />
                                <span className="font-medium">{match.fecha}</span>
                            </div>
                            <div className="flex items-center text-gray-600 mt-2 md:mt-0">
                                <Clock className="w-5 h-5 mr-2" />
                                <span className="font-medium">{match.hora}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 w-full">
                            <div className="flex flex-col md:flex-row items-center justify-end text-right gap-4">
                                <span className="text-xl md:text-2xl font-bold text-gray-800 order-2 md:order-1">{match.equipoA}</span>
                                <img src={getLogo(match.equipoA)} alt={match.equipoA} className="w-16 h-16 md:w-20 md:h-20 object-contain order-1 md:order-2" />
                            </div>

                            <div className="flex flex-col items-center justify-center px-4">
                                <span className="text-2xl font-black text-gray-300">VS</span>
                            </div>

                            <div className="flex flex-col md:flex-row items-center justify-start text-left gap-4">
                                <img src={getLogo(match.equipoB)} alt={match.equipoB} className="w-16 h-16 md:w-20 md:h-20 object-contain" />
                                <span className="text-xl md:text-2xl font-bold text-gray-800">{match.equipoB}</span>
                            </div>
                        </div>

                        <div className="w-full flex justify-center pt-2">
                            <span className="px-4 py-1 bg-green-100 text-green-800 text-sm font-bold rounded-full uppercase tracking-wide">
                                Por Jugar
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const TablaPosiciones = () => (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-green-500 pb-2 inline-block">
            Tabla de Posiciones
        </h2>
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-green-700 text-white">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Pos</th>
                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Club</th>
                            <th className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">PJ</th>
                            <th className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">PG</th>
                            <th className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">PE</th>
                            <th className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">PP</th>
                            <th className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">DG</th>
                            <th className="px-6 py-3 text-center text-xs font-bold uppercase tracking-wider">PTS</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {tablaData.sort((a, b) => b.pts - a.pts).map((row, index) => (
                            <tr key={index} className={index < 4 ? 'bg-green-50' : ''}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{index + 1}º</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.equipo}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">{row.pj}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">{row.pg}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">{row.pe}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">{row.pp}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">{row.dg}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-center font-bold text-gray-900">{row.pts}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="px-6 py-4 bg-gray-50 text-sm text-gray-500">
                * Los primeros 4 clasifican a la siguiente fase.
            </div>
        </div>
    </div>
);

const Institucional = () => (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-green-500 pb-2 inline-block">
            Institucional
        </h2>

        {/* Directorio - Featured Card */}
        <div className="mb-8">
            <div className="bg-white p-8 rounded-2xl shadow-xl border-l-4 border-green-600">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <Users className="w-8 h-8 mr-3 text-green-600" />
                    Directorio
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="border-b pb-4">
                        <span className="text-gray-600 text-sm font-semibold block mb-2">Presidente:</span>
                        <span className="text-gray-900 font-bold text-lg">Enrique Uribe</span>
                    </div>
                    <div className="border-b pb-4">
                        <span className="text-gray-600 text-sm font-semibold block mb-2">Vicepresidente:</span>
                        <span className="text-gray-900 font-bold text-lg">Victor Carvajal</span>
                    </div>
                    <div className="border-b pb-4">
                        <span className="text-gray-600 text-sm font-semibold block mb-2">Secretario de Actas:</span>
                        <span className="text-gray-900 font-bold text-lg">Javier</span>
                    </div>
                    <div className="border-b pb-4">
                        <span className="text-gray-600 text-sm font-semibold block mb-2">Tesorero:</span>
                        <span className="text-gray-900 font-bold text-lg">Jyana</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Other Committees */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Comité Técnico */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <Shield className="w-6 h-6 mr-2 text-green-600" />
                    Comité Técnico
                </h3>
                <ul className="space-y-3">
                    <li className="flex flex-col border-b pb-2">
                        <span className="text-gray-600 text-sm">Presidente del Comité:</span>
                        <span className="font-medium">Carlos Garcia</span>
                    </li>
                    <li className="flex flex-col border-b pb-2">
                        <span className="text-gray-600 text-sm">Vocal:</span>
                        <span className="font-medium">Merlyn Rodriguez</span>
                    </li>
                    <li className="flex flex-col">
                        <span className="text-gray-600 text-sm">Vocal:</span>
                        <span className="font-medium">Gerardo Teran</span>
                    </li>
                </ul>
            </div>

            {/* Comité de Penas */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <Shield className="w-6 h-6 mr-2 text-red-600" />
                    Comité de Penas
                </h3>
                <ul className="space-y-3">
                    <li className="flex flex-col border-b pb-2">
                        <span className="text-gray-600 text-sm">Presidente del Comité:</span>
                        <span className="font-medium">Jose Gonzales</span>
                    </li>
                    <li className="flex flex-col border-b pb-2">
                        <span className="text-gray-600 text-sm">Vocal:</span>
                        <span className="font-medium">Juan Rodriguez</span>
                    </li>
                    <li className="flex flex-col">
                        <span className="text-gray-600 text-sm">Vocal:</span>
                        <span className="font-medium">N/N</span>
                    </li>
                </ul>
            </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-green-800 mb-4">Documentación Oficial</h3>
            <p className="text-gray-600 mb-6">
                Descarga la convocatoria oficial de la temporada 2025 y los estatutos de la liga.
            </p>
            <button className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition-colors shadow-lg flex items-center mx-auto">
                <Shield className="w-5 h-5 mr-2" />
                Descargar Convocatoria 2025 (PDF)
            </button>
        </div>
    </div>
);

// --- DELEGADO & PANEL DE EQUIPOS SIMULATION DATA ---

const jyanaFixtureData = [
    { fecha: "Domingo 07/06/2026", hora: "09:30", rival: "Avaroa", cancha: "Cancha Licenciada", condicion: "Local" },
    { fecha: "Domingo 14/06/2026", hora: "15:30", rival: "Bush Vinto", cancha: "Stadium Vinto", condicion: "Visitante" },
    { fecha: "Domingo 21/06/2026", hora: "11:00", rival: "Peñarol", cancha: "Cancha Licenciada", condicion: "Local" },
    { fecha: "Domingo 28/06/2026", hora: "14:00", rival: "Bush Vinto Junior", cancha: "Stadium Vinto", condicion: "Visitante" },
    { fecha: "Domingo 05/07/2026", hora: "08:30", rival: "Millonarios", cancha: "Cancha Licenciada", condicion: "Local" },
    { fecha: "Domingo 12/07/2026", hora: "16:30", rival: "Amanecer", cancha: "Stadium Vinto", condicion: "Visitante" },
    { fecha: "Domingo 19/07/2026", hora: "13:00", rival: "The Strongest", cancha: "Cancha Licenciada", condicion: "Local" },
    { fecha: "Domingo 26/07/2026", hora: "10:00", rival: "Olimpic", cancha: "Stadium Vinto", condicion: "Visitante" },
    { fecha: "Domingo 02/08/2026", hora: "15:00", rival: "Deportivo Kali", cancha: "Cancha Licenciada", condicion: "Local" }
];

const jyanaJugadoresData = [
    { nombre: "Alejandro Chumacero", dorsal: 25, tipo: "Propio" },
    { nombre: "Alejandro Rocha", dorsal: 10, tipo: "Refuerzo" },
    { nombre: "Alvaro Melgar", dorsal: 13, tipo: "Propio" },
    { nombre: "Carlos Lampe", dorsal: 28, tipo: "Propio" },
    { nombre: "Carlos Mamani", dorsal: 2, tipo: "Propio" },
    { nombre: "Carmelo Algarañaz", dorsal: 35, tipo: "Propio" },
    { nombre: "Cristian Soliz", dorsal: 9, tipo: "Refuerzo" },
    { nombre: "Daniel Vaca", dorsal: 29, tipo: "Propio" },
    { nombre: "Diego Maradona Tapia", dorsal: 11, tipo: "Propio" },
    { nombre: "Edward Zenteno", dorsal: 27, tipo: "Propio" },
    { nombre: "Erwin Saavedra", dorsal: 31, tipo: "Propio" },
    { nombre: "Fernando Quiroga", dorsal: 8, tipo: "Refuerzo" },
    { nombre: "Gabriel Choque", dorsal: 4, tipo: "Propio" },
    { nombre: "Grover Torrico", dorsal: 15, tipo: "Propio" },
    { nombre: "Henry Vaca", dorsal: 32, tipo: "Propio" },
    { nombre: "Javier Pinto", dorsal: 14, tipo: "Propio" },
    { nombre: "Jeyson Chura", dorsal: 34, tipo: "Propio" },
    { nombre: "Jhasmani Campos", dorsal: 26, tipo: "Propio" },
    { nombre: "Jorge Salvatierra", dorsal: 12, tipo: "Propio" },
    { nombre: "Juan Pérez", dorsal: 1, tipo: "Propio" },
    { nombre: "Leonel Justiniano", dorsal: 30, tipo: "Propio" },
    { nombre: "Limberg Gutiérrez", dorsal: 16, tipo: "Préstamo" },
    { nombre: "Lionel Messi Flores", dorsal: 18, tipo: "Propio" },
    { nombre: "Luis Fernández", dorsal: 3, tipo: "Propio" },
    { nombre: "Marcelo Martins", dorsal: 20, tipo: "Propio" },
    { nombre: "Mateo Justiniano", dorsal: 7, tipo: "Refuerzo" },
    { nombre: "Miguel Ángel Claros", dorsal: 5, tipo: "Propio" },
    { nombre: "Pablo Escobar", dorsal: 23, tipo: "Propio" },
    { nombre: "Ramiro Vaca", dorsal: 33, tipo: "Propio" },
    { nombre: "Roberto Carlos Siles", dorsal: 6, tipo: "Propio" },
    { nombre: "Rodrigo Rojas", dorsal: 21, tipo: "Juvenil" },
    { nombre: "Ronald Raldes", dorsal: 19, tipo: "Propio" },
    { nombre: "Rudy Cardozo", dorsal: 24, tipo: "Propio" },
    { nombre: "Samuel Herbas", dorsal: 22, tipo: "Juvenil" },
    { nombre: "Wálter Flores", dorsal: 17, tipo: "Préstamo" }
];

const LoginPanel = ({ onLogin }) => {
    const [id, setId] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onLogin();
    };

    return (
        <div className="max-w-md mx-auto px-4 py-16 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
                <div className="bg-green-800 p-8 text-center text-white relative overflow-hidden">
                    <div className="absolute inset-0 opacity-15 bg-[url('https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80')] bg-cover bg-center"></div>
                    <div className="relative z-10 flex flex-col items-center">
                        <div className="bg-white/20 p-3 rounded-full mb-3 backdrop-blur-md">
                            <Lock className="w-8 h-8 text-white animate-pulse" />
                        </div>
                        <h2 className="text-2xl font-bold">Acceso al Panel de Equipo</h2>
                        <p className="text-green-200 text-sm mt-1">Ingresa con tus credenciales de delegado</p>
                    </div>
                </div>
                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">ID de Delegado</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                                <Users size={18} />
                            </span>
                            <input
                                type="text"
                                placeholder="Ej: DEL-JYAN-2026"
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                                value={id}
                                onChange={(e) => setId(e.target.value)}
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Contraseña</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                                <Lock size={18} />
                            </span>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-green-700 text-white py-3 px-4 rounded-lg font-bold hover:bg-green-800 transition-colors shadow-lg hover:shadow-xl flex items-center justify-center transform active:scale-[0.98] duration-100"
                    >
                        Ingresar al Panel
                    </button>
                    <p className="text-xs text-center text-gray-400 mt-4">
                        * Para esta versión de prueba, solo haz clic en "Ingresar al Panel".
                    </p>
                </form>
            </div>
        </div>
    );
};

const PanelEquipo = ({ onLogout }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [player, setPlayer] = useState(null);
    const [error, setError] = useState('');
    const [hasSearched, setHasSearched] = useState(false);
    const [activeSubTab, setActiveSubTab] = useState('fixture');

    const handleSearch = (e) => {
        e.preventDefault();
        setHasSearched(true);
        const found = jugadoresData.find(p => p.id === searchTerm.trim());

        if (found) {
            setPlayer(found);
            setError('');
        } else {
            setPlayer(null);
            setError('No se encontró ningún jugador con ese carnet de identidad.');
        }
    };

    const getLogo = (teamName) => {
        const club = clubesData.find(c => c.nombre === teamName);
        return club ? club.logo : null;
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in space-y-12">
            
            {/* Header del Panel */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden animate-slide-up">
                <div className="bg-gradient-to-r from-green-800 to-green-950 px-6 py-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="bg-white rounded-full p-1 shadow-lg w-16 h-16 flex items-center justify-center overflow-hidden">
                            <img
                                src="/logos/j-yana.png"
                                alt="J Yana Logo"
                                className="w-full h-full object-contain"
                                onError={(e) => {
                                    e.target.src = "/j-yana/j-yana-logo.jpg";
                                }}
                            />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold tracking-tight">Administración: Club J Yana</h3>
                            <p className="text-green-300 text-sm">Panel Interno de Gestión Deportiva</p>
                        </div>
                    </div>
                    
                    <button
                        onClick={onLogout}
                        className="bg-red-600/95 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors duration-200 shadow-md transform active:scale-95"
                    >
                        <LogOut size={16} />
                        Cerrar Sesión
                    </button>
                </div>
            </div>

            {/* Buscador de Jugadores (Subsección Superior) */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Search className="w-5 h-5 mr-2 text-green-600" />
                    Búsqueda de Jugadores en la Liga
                </h4>
                <p className="text-gray-500 text-sm mb-6">
                    Consulta el registro nacional de pases y habilitación de jugadores de cualquier equipo ingresando su C.I.
                </p>
                <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 mb-6">
                    <input
                        type="text"
                        placeholder="Ingrese Carnet de Identidad (ej: 1111 o 4444)"
                        className="flex-1 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-lg"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button
                        type="submit"
                        className="bg-green-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-green-700 transition-colors flex items-center justify-center shadow-md active:scale-98"
                    >
                        <Search className="w-5 h-5 mr-2" />
                        Verificar Registro
                    </button>
                </form>

                {hasSearched && !player && error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg animate-fade-in">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <X className="h-5 w-5 text-red-400" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-red-700">{error}</p>
                            </div>
                        </div>
                    </div>
                )}

                {player && (
                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 animate-slide-up max-w-2xl mx-auto">
                        <div className="flex flex-col sm:flex-row items-center gap-6">
                            <img
                                src={player.foto}
                                alt={player.nombre}
                                className="w-28 h-28 rounded-full border-4 border-white bg-white shadow-md"
                            />
                            <div className="text-center sm:text-left flex-1">
                                <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                                    <span className="bg-green-100 text-green-800 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                                        Habilitado
                                    </span>
                                </div>
                                <h3 className="text-2xl font-extrabold text-gray-900">{player.nombre}</h3>
                                <div className="text-gray-600 font-semibold mt-1 flex items-center justify-center sm:justify-start gap-2">
                                    {(() => {
                                        const cLogo = getLogo(player.equipoActual);
                                        return cLogo ? (
                                            <img src={cLogo} alt={player.equipoActual} className="w-6 h-6 object-contain" />
                                        ) : (
                                            <Shield className="w-4 h-4 text-green-600" />
                                        );
                                    })()}
                                    {player.equipoActual}
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 border-t border-gray-200 pt-6">
                            <h5 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wide">Trayectoria Histórica</h5>
                            <div className="space-y-3">
                                {[...player.historial].sort((a, b) => b.año - a.año).map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-4">
                                        <span className="bg-green-700 text-white font-black text-xs px-2.5 py-1 rounded">
                                            {item.año}
                                        </span>
                                        <span className="text-gray-700 font-medium">{item.equipo}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Pestañas Paralelas Inferiores */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="flex border-b border-gray-200 bg-gray-50">
                    <button
                        onClick={() => setActiveSubTab('fixture')}
                        className={`flex-1 py-4 md:py-5 text-center font-extrabold border-b-2 text-sm sm:text-base md:text-lg transition-all flex items-center justify-center gap-1.5 sm:gap-2 ${
                            activeSubTab === 'fixture'
                                ? 'border-green-700 text-green-700 bg-white'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-100/50'
                        }`}
                    >
                        <Calendar size={18} className="flex-shrink-0" />
                        <span>Fixture J Yana</span>
                    </button>
                    <button
                        onClick={() => setActiveSubTab('plantilla')}
                        className={`flex-1 py-4 md:py-5 text-center font-extrabold border-b-2 text-sm sm:text-base md:text-lg transition-all flex items-center justify-center gap-1.5 sm:gap-2 ${
                            activeSubTab === 'plantilla'
                                ? 'border-green-700 text-green-700 bg-white'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-100/50'
                        }`}
                    >
                        <Users size={18} className="flex-shrink-0" />
                        <span>Plantel J Yana</span>
                    </button>
                </div>

                <div className="p-4 sm:p-6 md:p-8">
                    {activeSubTab === 'fixture' ? (
                        /* PESTAÑA: FIXTURE J YANA */
                        <div className="space-y-6">
                            <div className="flex justify-between items-center border-b pb-4 flex-wrap gap-2">
                                <h4 className="text-lg sm:text-xl font-bold text-gray-900">Programación de Partidos - Liga 2026</h4>
                                <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full border border-green-200">
                                    Categoría Honor
                                </span>
                            </div>
                            
                            <div className="grid gap-4">
                                {jyanaFixtureData.map((partido, index) => (
                                    <div
                                        key={index}
                                        className="bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-5 hover:shadow-md transition-shadow flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6"
                                    >
                                        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 flex-1 w-full">
                                            {/* Local vs Visitante badge */}
                                            <span className={`px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wider text-center w-20 sm:w-24 flex-shrink-0 ${
                                                partido.condicion === 'Local' 
                                                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                                                    : 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                                            }`}>
                                                {partido.condicion}
                                            </span>

                                            {/* Cruce de Equipos */}
                                            <div className="flex items-center justify-center gap-2 xs:gap-4 flex-1 w-full sm:w-auto">
                                                <div className="flex items-center gap-1.5 xs:gap-2 justify-end text-right w-24 xs:w-28 sm:w-36">
                                                    <span className="font-extrabold text-gray-800 text-xs xs:text-sm md:text-base truncate">J Yana</span>
                                                    <img
                                                        src="/logos/j-yana.png"
                                                        alt="J Yana"
                                                        className="w-8 h-8 xs:w-10 xs:h-10 object-contain flex-shrink-0"
                                                        onError={(e) => {
                                                            e.target.src = "/j-yana/j-yana-logo.jpg";
                                                        }}
                                                    />
                                                </div>
                                                <span className="font-black text-gray-300 text-xs xs:text-sm">VS</span>
                                                <div className="flex items-center gap-1.5 xs:gap-2 justify-start text-left w-24 xs:w-28 sm:w-36">
                                                    <img src={getLogo(partido.rival)} alt={partido.rival} className="w-8 h-8 xs:w-10 xs:h-10 object-contain flex-shrink-0" />
                                                    <span className="font-extrabold text-gray-800 text-xs xs:text-sm md:text-base truncate">{partido.rival}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Fecha, Hora y Cancha */}
                                        <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 sm:gap-4 w-full md:w-auto text-xs sm:text-sm text-gray-600 border-t md:border-t-0 pt-3 md:pt-0">
                                            <div className="flex items-center gap-1.5 font-medium">
                                                <Calendar className="w-4 h-4 text-green-600 flex-shrink-0" />
                                                <span>{partido.fecha}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 font-bold text-gray-800">
                                                <Clock className="w-4 h-4 text-green-600 flex-shrink-0" />
                                                <span>{partido.hora}</span>
                                            </div>
                                            <span className={`px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold ${
                                                partido.cancha === 'Stadium Vinto'
                                                    ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                                    : 'bg-teal-100 text-teal-800 border border-teal-200'
                                            }`}>
                                                {partido.cancha}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        /* PESTAÑA: PLANTILLA J YANA */
                        <div className="space-y-6">
                            <div className="flex justify-between items-center border-b pb-4 flex-wrap gap-3">
                                <div>
                                    <h4 className="text-lg sm:text-xl font-bold text-gray-900">Plantel Oficial Habilitado</h4>
                                    <p className="text-xs sm:text-sm text-gray-500 mt-1">Total registrados: 35 jugadores del club</p>
                                </div>
                                <div className="flex flex-wrap gap-1.5 sm:gap-2 text-[10px] sm:text-xs">
                                    <span className="bg-purple-100 text-purple-800 border border-purple-200 px-2 py-0.5 sm:py-1 rounded font-bold">4 Refuerzos</span>
                                    <span className="bg-amber-100 text-amber-800 border border-amber-200 px-2 py-0.5 sm:py-1 rounded font-bold">2 Juveniles</span>
                                    <span className="bg-blue-100 text-blue-800 border border-blue-200 px-2 py-0.5 sm:py-1 rounded font-bold">2 Préstamos</span>
                                    <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-0.5 sm:py-1 rounded font-bold">27 Propios</span>
                                </div>
                            </div>

                            <div className="max-w-2xl mx-auto flex flex-col gap-3">
                                {[...jyanaJugadoresData].sort((a, b) => a.nombre.localeCompare(b.nombre)).map((j, index) => (
                                    <div
                                        key={index}
                                        className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 sm:p-4 flex items-center justify-between hover:border-green-300 transition-colors shadow-sm hover:shadow"
                                    >
                                        <div className="flex items-center gap-3 sm:gap-4">
                                            <div className="w-10 h-10 bg-green-800 text-white rounded-full flex items-center justify-center font-black text-sm shadow-inner flex-shrink-0">
                                                #{j.dorsal}
                                            </div>
                                            <div>
                                                <h5 className="font-extrabold text-gray-800 text-xs sm:text-base">{j.nombre}</h5>
                                                <p className="text-[10px] sm:text-xs text-gray-400">Habilitado • F.C. J Yana</p>
                                            </div>
                                        </div>
                                        
                                        {/* Badge identificador */}
                                        <span className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded text-[9px] sm:text-[10px] font-black uppercase tracking-wider ${
                                            j.tipo === 'Refuerzo'
                                                ? 'bg-purple-100 text-purple-800 border border-purple-200'
                                                : j.tipo === 'Juvenil'
                                                ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                                : j.tipo === 'Préstamo'
                                                ? 'bg-blue-100 text-blue-800 border border-blue-200'
                                                : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                        }`}>
                                            {j.tipo}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const Contacto = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-green-500 pb-2 inline-block">
            Contacto
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
            <div>
                <div className="bg-white p-8 rounded-xl shadow-lg mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
                    <div className="space-y-6">
                        <div className="flex items-start">
                            <MapPin className="w-6 h-6 text-green-600 mt-1 mr-4" />
                            <div>
                                <h4 className="font-bold text-gray-800">Dirección</h4>
                                <p className="text-gray-600">Av. Principal s/n, Plaza Principal de Vinto<br />Cochabamba, Bolivia</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <Phone className="w-6 h-6 text-green-600 mt-1 mr-4" />
                            <div>
                                <h4 className="font-bold text-gray-800">Teléfono</h4>
                                <p className="text-gray-600">+591 4 444-1234</p>
                                <p className="text-gray-600">+591 777-88899 (WhatsApp)</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <Mail className="w-6 h-6 text-green-600 mt-1 mr-4" />
                            <div>
                                <h4 className="font-bold text-gray-800">Email</h4>
                                <p className="text-gray-600">contacto@ligavinto.com</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <Clock className="w-6 h-6 text-green-600 mt-1 mr-4" />
                            <div>
                                <h4 className="font-bold text-gray-800">Horario de Atención</h4>
                                <p className="text-gray-600">Lunes a Viernes: 08:00 - 16:00</p>
                                <p className="text-gray-600">Sábados: 09:00 - 12:00</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="h-full min-h-[400px] bg-gray-200 rounded-xl overflow-hidden shadow-lg relative">
                <div className="absolute inset-0 flex items-center justify-center bg-gray-300">
                    <div className="text-center p-6">
                        <MapPin className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                        <p className="text-xl font-bold text-gray-600">Mapa de Ubicación</p>
                        <p className="text-gray-500">(Integración con Google Maps)</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const Footer = () => (
    <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
                <div>
                    <h3 className="text-2xl font-bold mb-4 flex flex-col">
                        <span className="uppercase tracking-wide text-gray-300 text-sm">Liga de Fútbol</span>
                        <span className="text-5xl text-green-500 font-black tracking-tighter -mt-1">VINTO</span>
                    </h3>
                    <p className="text-gray-400">
                        Promoviendo el fútbol y los valores deportivos en nuestra comunidad desde 1985.
                    </p>
                </div>
                <div>
                    <h4 className="text-lg font-bold mb-4">Enlaces Rápidos</h4>
                    <ul className="space-y-2 text-gray-400">
                        <li><a href="#" className="hover:text-white">Reglamento</a></li>
                        <li><a href="#" className="hover:text-white">Noticias</a></li>
                        <li><a href="#" className="hover:text-white">Galería</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-lg font-bold mb-4">Síguenos</h4>
                    <div className="flex space-x-4">
                        <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                            <span className="sr-only">Facebook</span>
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                        </a>
                        <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                            <span className="sr-only">Instagram</span>
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                        </a>
                    </div>
                </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
                © 2025 Liga de Fútbol Vinto. Todos los derechos reservados.
            </div>
        </div>
    </footer>
);

// --- MAIN APP COMPONENT ---

const App = () => {
    const [activeTab, setActiveTab] = useState('inicio');
    const [selectedClub, setSelectedClub] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const renderContent = () => {
        if (selectedClub) {
            if (selectedClub === 'J Yana') {
                return <ClubJYana onBack={() => setSelectedClub(null)} />;
            }
            // Fallback for other clubs if we add them later
            return <Clubes onClubClick={setSelectedClub} />;
        }

        switch (activeTab) {
            case 'inicio': return <Inicio />;
            case 'clubes': return <Clubes onClubClick={setSelectedClub} />;
            case 'fixture': return <Fixture />;
            case 'tabla': return <TablaPosiciones />;
            case 'institucional': return <Institucional />;
            case 'panel-equipo': 
                return isLoggedIn ? (
                    <PanelEquipo onLogout={() => setIsLoggedIn(false)} />
                ) : (
                    <LoginPanel onLogin={() => setIsLoggedIn(true)} />
                );
            case 'contacto': return <Contacto />;
            default: return <Inicio />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans flex flex-col justify-between">
            <div className="flex-grow">
                <Navbar activeTab={activeTab} setActiveTab={(tab) => { setActiveTab(tab); setSelectedClub(null); if (tab !== 'panel-equipo') setIsLoggedIn(false); }} />
                <main className="pb-20">
                    {renderContent()}
                </main>
            </div>
            <Footer />
        </div>
    );
};

export default App;
