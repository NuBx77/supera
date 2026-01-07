import React, { useState, useEffect } from 'react';
import { 
  Brain, Calendar, BookOpen, Users, Phone, MapPin, Clock, 
  CheckCircle, ArrowRight, Menu, X, Zap, Smile, Activity, 
  Coffee, Award, ChevronRight, Settings, Plus, Trash, Image as ImageIcon,
  Palette, Edit3, Save, LogOut
} from 'lucide-react';

// --- DADOS INICIAIS (O "Banco de Dados" Padrão) ---
const INITIAL_DATA = {
  config: {
    unitName: "Nova Odessa",
    phone: "(19) 3466-0000",
    address: "Rua Ampélio Gazetta, 2410 - Bela Vista",
    whatsappLink: "https://wa.me/551934660000",
  },
  colors: {
    primary: "#1d4ed8",   // Azul Royal (bg-blue-700)
    secondary: "#f97316", // Laranja (bg-orange-500)
    textPrimary: "#1e3a8a", // Azul Escuro Texto
    textSecondary: "#ea580c" // Laranja Escuro Texto
  },
  images: {
    homeHero: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    kidsHero: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
    adultsHero: "https://images.unsplash.com/photo-1552581234-26160f608093?w=800&q=80",
    seniorsHero: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=800&q=80",
    abacus: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=800&q=80"
  },
  events: [
    { id: 1, day: "15", month: "DEZ", title: "Campeonato Interno de Ábaco", time: "14:00 - 17:00", desc: "Etapa preparatória para o torneio regional.", status: "Confirmado" },
    { id: 2, day: "22", month: "DEZ", title: "Café com Memória (Gratuito)", time: "09:00 - 11:00", desc: "Workshop aberto para a comunidade 60+.", status: "Vagas Abertas" },
    { id: 3, day: "10", month: "JAN", title: "Colônia de Férias Neuróbica", time: "13:00 - 18:00", desc: "Atividades intensivas para crianças.", status: "Em Breve" }
  ]
};

const App = () => {
  // Estado Global do Site
  const [content, setContent] = useState(INITIAL_DATA);
  const [currentPage, setCurrentPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
   
  // Estado do Admin
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminTab, setAdminTab] = useState('geral'); // geral, imagens, eventos

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  }, [currentPage]);

  const navigate = (page) => setCurrentPage(page);

  // --- FUNÇÕES DO ADMIN ---
  const handleUpdateConfig = (key, value) => {
    setContent(prev => ({ ...prev, config: { ...prev.config, [key]: value } }));
  };

  const handleUpdateColor = (key, value) => {
    setContent(prev => ({ ...prev, colors: { ...prev.colors, [key]: value } }));
  };

  const handleUpdateImage = (key, value) => {
    setContent(prev => ({ ...prev, images: { ...prev.images, [key]: value } }));
  };

  const handleAddEvent = () => {
    const newEvent = { 
      id: Date.now(), 
      day: "01", 
      month: "JAN", 
      title: "Novo Evento", 
      time: "00:00", 
      desc: "Descrição do evento...", 
      status: "Em Breve" 
    };
    setContent(prev => ({ ...prev, events: [...prev.events, newEvent] }));
  };

  const handleDeleteEvent = (id) => {
    setContent(prev => ({ ...prev, events: prev.events.filter(e => e.id !== id) }));
  };

  const handleUpdateEvent = (id, field, value) => {
    setContent(prev => ({
      ...prev,
      events: prev.events.map(e => e.id === id ? { ...e, [field]: value } : e)
    }));
  };

  // --- COMPONENTES VISUAIS ---

  const Header = () => (
    <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-100">
      {isAdmin && (
        <div className="bg-gray-800 text-white text-xs py-1 px-4 flex justify-between items-center">
          <span>🛠️ Modo Administrador Ativo</span>
          <button onClick={() => setIsAdmin(false)} className="hover:text-red-300">Sair do Admin</button>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => navigate('home')}
          >
            {/* Logo Dinâmico */}
            <div 
              className="flex flex-col items-center justify-center w-12 h-12 rounded-lg text-white font-bold text-xs leading-none"
              style={{ backgroundColor: content.colors.primary }}
            >
              <span>SU</span>
              <span className="text-orange-200">PE</span>
              <span>RA</span>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight" style={{ color: content.colors.textPrimary }}>MÉTODO SUPERA</span>
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: content.colors.textSecondary }}>{content.config.unitName}</span>
            </div>
          </div>
           
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            <button onClick={() => navigate('home')} className="text-sm font-bold uppercase tracking-wide text-gray-600 hover:text-gray-900 transition">Início</button>
            <div className="relative group">
              <button className="text-sm font-bold uppercase tracking-wide text-gray-600 hover:text-gray-900 transition flex items-center gap-1">
                Para Quem?
              </button>
              <div className="absolute top-full -left-4 w-48 bg-white shadow-xl rounded-lg py-2 hidden group-hover:block border-t-4" style={{ borderColor: content.colors.secondary }}>
                <button onClick={() => navigate('kids')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 font-medium">Crianças e Jovens</button>
                <button onClick={() => navigate('adults')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 font-medium">Adultos</button>
                <button onClick={() => navigate('seniors')} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 font-medium">60+ (Seniors)</button>
              </div>
            </div>
            <button onClick={() => navigate('agenda')} className="text-sm font-bold uppercase tracking-wide text-gray-600 hover:text-gray-900 transition">Agenda</button>
            <button onClick={() => navigate('blog')} className="text-sm font-bold uppercase tracking-wide text-gray-600 hover:text-gray-900 transition">Blog</button>
            <a 
              href="#contact" 
              className="text-white px-6 py-2.5 rounded-full font-bold shadow-lg transform hover:-translate-y-0.5 transition flex items-center gap-2"
              style={{ backgroundColor: content.colors.secondary }}
            >
              <Calendar size={18} /> Aula Grátis
            </a>
          </div>

          {/* Mobile Button */}
          <div className="lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2" style={{ color: content.colors.primary }}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full shadow-2xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <button onClick={() => navigate('home')} className="block w-full text-left px-4 py-3 text-base font-bold text-gray-700 border-b border-gray-50">Início</button>
            <button onClick={() => navigate('kids')} className="block w-full text-left px-4 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-lg">👶 Para Crianças</button>
            <button onClick={() => navigate('adults')} className="block w-full text-left px-4 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-lg">💼 Para Adultos</button>
            <button onClick={() => navigate('seniors')} className="block w-full text-left px-4 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 rounded-lg">👴 Para 60+</button>
            <button onClick={() => navigate('agenda')} className="block w-full text-left px-4 py-3 text-base font-bold text-gray-700 border-b border-gray-50">Agenda</button>
            <button onClick={() => navigate('blog')} className="block w-full text-left px-4 py-3 text-base font-bold text-gray-700 border-b border-gray-50">Blog</button>
            <button 
              className="w-full mt-4 text-white py-3 rounded-lg font-bold shadow-md"
              style={{ backgroundColor: content.colors.secondary }}
            >
              Agendar Agora
            </button>
          </div>
        </div>
      )}
    </nav>
  );

  const Footer = () => (
    <footer className="bg-gray-900 text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
             <div className="flex items-center gap-2 mb-6">
               <div 
                className="flex flex-col items-center justify-center w-10 h-10 rounded text-white font-bold text-[10px] leading-none"
                style={{ backgroundColor: content.colors.primary }}
               >
                <span>SU</span><span>PE</span><span>RA</span>
              </div>
              <span className="font-bold text-lg">{content.config.unitName}</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Desperte o potencial do seu cérebro. A primeira escola de ginástica cerebral do Brasil.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6" style={{ color: content.colors.secondary }}>Links Rápidos</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><button onClick={() => navigate('home')} className="hover:text-white transition">Início</button></li>
              <li><button onClick={() => navigate('kids')} className="hover:text-white transition">Para Crianças</button></li>
              <li><button onClick={() => navigate('agenda')} className="hover:text-white transition">Agenda</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6" style={{ color: content.colors.secondary }}>Contato</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} style={{ color: content.colors.primary }} className="shrink-0 mt-0.5" />
                <span>{content.config.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} style={{ color: content.colors.primary }} className="shrink-0" />
                <span>{content.config.phone}</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-6" style={{ color: content.colors.secondary }}>Área Restrita</h4>
            <p className="text-gray-400 text-sm mb-4">Acesso para franqueados e gerentes.</p>
            <button 
              onClick={() => { setIsAdmin(true); navigate('admin'); }}
              className="w-full border border-gray-700 hover:bg-gray-800 text-white py-2 rounded-lg font-bold transition flex items-center justify-center gap-2"
            >
              <Settings size={18} /> Acessar Admin
            </button>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-xs">
          <p>&copy; 2024 SUPERA {content.config.unitName}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );

  const AdminPage = () => (
    <div className="min-h-screen bg-gray-100 pb-20">
      <div className="bg-gray-900 text-white py-8 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Settings className="text-orange-500" /> Painel Administrativo
          </h1>
          <button 
            onClick={() => { setIsAdmin(false); navigate('home'); }}
            className="text-gray-400 hover:text-white flex items-center gap-1 text-sm"
          >
            <LogOut size={16} /> Sair
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <div className="md:w-64 flex flex-col gap-2">
            <button 
              onClick={() => setAdminTab('geral')} 
              className={`p-4 text-left rounded-lg font-semibold flex items-center gap-2 ${adminTab === 'geral' ? 'bg-white shadow text-blue-700 border-l-4 border-blue-700' : 'text-gray-600 hover:bg-white/50'}`}
            >
              <Palette size={18} /> Cores e Info
            </button>
            <button 
              onClick={() => setAdminTab('imagens')} 
              className={`p-4 text-left rounded-lg font-semibold flex items-center gap-2 ${adminTab === 'imagens' ? 'bg-white shadow text-blue-700 border-l-4 border-blue-700' : 'text-gray-600 hover:bg-white/50'}`}
            >
              <ImageIcon size={18} /> Imagens
            </button>
            <button 
              onClick={() => setAdminTab('eventos')} 
              className={`p-4 text-left rounded-lg font-semibold flex items-center gap-2 ${adminTab === 'eventos' ? 'bg-white shadow text-blue-700 border-l-4 border-blue-700' : 'text-gray-600 hover:bg-white/50'}`}
            >
              <Calendar size={18} /> Agenda e Eventos
            </button>
          </div>

          {/* Content */}
          <div className="flex-1">
            
            {/* TAB GERAL: Cores e Infos Básicas */}
            {adminTab === 'geral' && (
              <div className="bg-white p-8 rounded-xl shadow-sm space-y-8">
                <div>
                  <h2 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">Informações da Unidade</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1">Nome da Cidade/Unidade</label>
                      <input 
                        type="text" 
                        value={content.config.unitName} 
                        onChange={(e) => handleUpdateConfig('unitName', e.target.value)}
                        className="w-full border rounded p-2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1">Telefone</label>
                      <input 
                        type="text" 
                        value={content.config.phone} 
                        onChange={(e) => handleUpdateConfig('phone', e.target.value)}
                        className="w-full border rounded p-2"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-bold text-gray-600 mb-1">Endereço Completo</label>
                      <input 
                        type="text" 
                        value={content.config.address} 
                        onChange={(e) => handleUpdateConfig('address', e.target.value)}
                        className="w-full border rounded p-2"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">Cores do Tema</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1">Cor Primária (Azul)</label>
                      <div className="flex items-center gap-2">
                        <input 
                          type="color" 
                          value={content.colors.primary} 
                          onChange={(e) => handleUpdateColor('primary', e.target.value)}
                          className="h-10 w-10 border rounded cursor-pointer"
                        />
                        <span className="text-xs text-gray-500">{content.colors.primary}</span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1">Cor Secundária (Laranja)</label>
                      <div className="flex items-center gap-2">
                        <input 
                          type="color" 
                          value={content.colors.secondary} 
                          onChange={(e) => handleUpdateColor('secondary', e.target.value)}
                          className="h-10 w-10 border rounded cursor-pointer"
                        />
                        <span className="text-xs text-gray-500">{content.colors.secondary}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB IMAGENS */}
            {adminTab === 'imagens' && (
              <div className="bg-white p-8 rounded-xl shadow-sm space-y-6">
                <h2 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">Gerenciar Imagens</h2>
                <p className="text-sm text-gray-500 mb-4">Cole a URL (link) da imagem desejada. Recomendo usar Unsplash ou links diretos.</p>
                
                {Object.entries(content.images).map(([key, url]) => (
                  <div key={key} className="flex flex-col md:flex-row gap-4 items-start border p-4 rounded-lg bg-gray-50">
                    <img src={url} alt={key} className="w-32 h-20 object-cover rounded shadow bg-gray-200" />
                    <div className="flex-1 w-full">
                      <label className="block text-sm font-bold text-gray-700 mb-1 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</label>
                      <input 
                        type="text" 
                        value={url} 
                        onChange={(e) => handleUpdateImage(key, e.target.value)}
                        className="w-full border rounded p-2 text-sm text-gray-600 font-mono"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB EVENTOS */}
            {adminTab === 'eventos' && (
              <div className="bg-white p-8 rounded-xl shadow-sm space-y-6">
                <div className="flex justify-between items-center border-b pb-4">
                  <h2 className="text-xl font-bold text-gray-800">Agenda de Eventos</h2>
                  <button 
                    onClick={handleAddEvent}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-green-700"
                  >
                    <Plus size={16} /> Novo Evento
                  </button>
                </div>

                <div className="space-y-4">
                  {content.events.map((event) => (
                    <div key={event.id} className="border rounded-xl p-4 bg-gray-50 relative group">
                      <button 
                        onClick={() => handleDeleteEvent(event.id)}
                        className="absolute top-4 right-4 text-red-400 hover:text-red-600 bg-white p-1 rounded shadow"
                        title="Excluir Evento"
                      >
                        <Trash size={18} />
                      </button>

                      <div className="grid md:grid-cols-12 gap-4">
                        {/* Data */}
                        <div className="md:col-span-2 flex flex-col gap-2">
                          <input 
                            type="text" 
                            value={event.day} 
                            onChange={(e) => handleUpdateEvent(event.id, 'day', e.target.value)}
                            className="w-full border rounded p-1 text-center font-bold text-xl"
                            placeholder="Dia"
                          />
                          <input 
                            type="text" 
                            value={event.month} 
                            onChange={(e) => handleUpdateEvent(event.id, 'month', e.target.value)}
                            className="w-full border rounded p-1 text-center font-bold text-xs uppercase"
                            placeholder="Mês"
                          />
                        </div>

                        {/* Detalhes */}
                        <div className="md:col-span-10 space-y-2">
                           <input 
                            type="text" 
                            value={event.title} 
                            onChange={(e) => handleUpdateEvent(event.id, 'title', e.target.value)}
                            className="w-full border rounded p-2 font-bold text-gray-800"
                            placeholder="Título do Evento"
                          />
                           <div className="flex gap-2">
                            <input 
                              type="text" 
                              value={event.time} 
                              onChange={(e) => handleUpdateEvent(event.id, 'time', e.target.value)}
                              className="w-1/3 border rounded p-2 text-sm text-gray-600"
                              placeholder="Horário"
                            />
                            <input 
                              type="text" 
                              value={event.status} 
                              onChange={(e) => handleUpdateEvent(event.id, 'status', e.target.value)}
                              className="w-2/3 border rounded p-2 text-sm text-green-600 font-bold"
                              placeholder="Status (Ex: Confirmado)"
                            />
                           </div>
                           <textarea 
                             value={event.desc} 
                             onChange={(e) => handleUpdateEvent(event.id, 'desc', e.target.value)}
                             className="w-full border rounded p-2 text-sm text-gray-600"
                             placeholder="Descrição curta do evento"
                             rows="2"
                           />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );

  const ContactForm = ({ title = "Agende sua Aula Grátis", subtitle = `Preencha o formulário e nossa equipe de ${content.config.unitName} entrará em contato.` }) => (
    <section id="contact" className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-5/12 p-10 text-white flex flex-col justify-between relative overflow-hidden" style={{ backgroundColor: content.colors.primary }}>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4">{title}</h3>
              <p className="opacity-80 mb-8">{subtitle}</p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-black/20 rounded-full flex items-center justify-center">
                    <Phone size={20} style={{ color: content.colors.secondary }} />
                  </div>
                  <div>
                    <p className="text-xs opacity-70 uppercase font-bold">Ligue para nós</p>
                    <p className="font-semibold">{content.config.phone}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="md:w-7/12 p-10">
            <form className="space-y-5">
              <input type="text" className="w-full px-4 py-3 rounded-lg border outline-none" placeholder="Seu nome" />
              <input type="tel" className="w-full px-4 py-3 rounded-lg border outline-none" placeholder={content.config.phone} />
              <button className="w-full text-white font-bold py-4 rounded-lg shadow-lg" style={{ backgroundColor: content.colors.secondary }}>
                Garantir Minha Aula Grátis
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );

  const HomePage = () => (
    <>
      <section className="relative text-white pt-24 pb-32 overflow-hidden" style={{ backgroundColor: content.colors.textPrimary }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-8">
              <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-sm font-semibold border border-white/20">
                <Award size={16} style={{ color: content.colors.secondary }} /> Unidade Referência em {content.config.unitName}
              </div>
              <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight">
                Uma mente <span style={{ color: content.colors.secondary }}>ativa</span> transforma a sua vida.
              </h1>
              <p className="text-xl opacity-90 max-w-lg leading-relaxed">
                Mais memória, foco e raciocínio para todas as idades.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <a href="#contact" className="text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:opacity-90 transition flex items-center gap-2" style={{ backgroundColor: content.colors.secondary }}>
                  Agendar Aula Grátis <ArrowRight size={20} />
                </a>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative rounded-3xl overflow-hidden border-8 border-white/10 shadow-2xl">
                <img src={content.images.homeHero} alt="Alunos estudando" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Atalhos */}
      <section className="py-20 bg-white -mt-16 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Crianças e Jovens", icon: <Smile size={40} />, page: 'kids', desc: "Notas altas e foco." },
              { title: "Adultos", icon: <Activity size={40} />, page: 'adults', desc: "Produtividade e carreira." },
              { title: "60+ (Seniors)", icon: <Coffee size={40} />, page: 'seniors', desc: "Longevidade e memória." }
            ].map((card, i) => (
              <div key={i} onClick={() => navigate(card.page)} className="bg-gray-50 rounded-2xl p-8 cursor-pointer hover:shadow-xl transition border hover:border-blue-200">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-white mb-6 shadow-lg" style={{ backgroundColor: content.colors.primary }}>
                  {card.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{card.title}</h3>
                <p className="text-gray-600 mb-6">{card.desc}</p>
                <span className="font-bold flex items-center gap-2" style={{ color: content.colors.textPrimary }}>Saiba mais <ArrowRight size={18} /></span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactForm />
    </>
  );

  const AgendaPage = () => (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="text-white py-16 px-4 text-center" style={{ backgroundColor: content.colors.textPrimary }}>
        <h1 className="text-3xl font-bold">Agenda {content.config.unitName}</h1>
        <p className="opacity-80 mt-2">Fique por dentro dos eventos e workshops.</p>
      </div>
       
      <div className="max-w-4xl mx-auto px-4 -mt-8">
        <div className="space-y-6">
          {content.events.length === 0 ? (
            <div className="bg-white p-8 rounded-xl text-center text-gray-500 shadow">
              Nenhum evento agendado no momento.
            </div>
          ) : (
            content.events.map((event) => (
              <div key={event.id} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col sm:flex-row hover:shadow-lg transition border-l-8" style={{ borderLeftColor: content.colors.secondary }}>
                <div className="bg-gray-100 p-6 flex flex-col items-center justify-center min-w-[120px]">
                  <span className="text-3xl font-bold text-gray-800">{event.day}</span>
                  <span className="text-sm font-bold text-gray-500 uppercase">{event.month}</span>
                </div>
                <div className="p-6 flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-gray-900">{event.title}</h3>
                    <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded">{event.status}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mt-2 mb-3">
                    <Clock size={16} /> {event.time}
                  </div>
                  <p className="text-gray-600">{event.desc}</p>
                  <button className="mt-4 font-bold text-sm hover:underline" style={{ color: content.colors.textPrimary }}>Inscrever-se no evento →</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  // Páginas Simples (Renderizam com base na imagem do admin)
  const KidsPage = () => (
    <div className="bg-blue-50 min-h-screen">
      <div className="text-white py-20 px-4 text-center" style={{ backgroundColor: content.colors.primary }}>
        <h1 className="text-4xl font-extrabold mb-4">Crianças e Jovens</h1>
        <p className="text-xl opacity-90">Foco total nos estudos.</p>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <img src={content.images.kidsHero} className="rounded-2xl shadow-xl w-full max-h-[500px] object-cover mb-12" alt="Kids" />
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Ajude seu filho a se concentrar</h2>
        <p className="max-w-2xl mx-auto text-gray-600 mb-8">O método SUPERA utiliza ferramentas como o ábaco para desenvolver o raciocínio lógico.</p>
        <ContactForm title="Transforme o futuro do seu filho" />
      </div>
    </div>
  );

  const AdultsPage = () => (
    <div className="bg-gray-50 min-h-screen">
      <div className="text-white py-20 px-4 text-center" style={{ backgroundColor: content.colors.textPrimary }}>
        <h1 className="text-4xl font-extrabold mb-4">Adultos e Carreira</h1>
        <p className="text-xl opacity-90">Produtividade Máxima.</p>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <img src={content.images.adultsHero} className="rounded-2xl shadow-xl w-full max-h-[500px] object-cover mb-12" alt="Adultos" />
        <ContactForm title="Acelere sua carreira" />
      </div>
    </div>
  );

  const SeniorsPage = () => (
    <div className="bg-green-50 min-h-screen">
      <div className="text-white py-20 px-4 text-center bg-green-700">
        <h1 className="text-4xl font-extrabold mb-4">60+ (Seniors)</h1>
        <p className="text-xl opacity-90">Longevidade Ativa.</p>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <img src={content.images.seniorsHero} className="rounded-2xl shadow-xl w-full max-h-[500px] object-cover mb-12" alt="Seniors" />
        <ContactForm title="Venha tomar um café conosco" />
      </div>
    </div>
  );

  const BlogPage = () => (
     <div className="min-h-screen bg-gray-50 flex items-center justify-center">
       <div className="text-center p-8">
         <BookOpen size={64} className="mx-auto text-gray-300 mb-4"/>
         <h2 className="text-2xl font-bold text-gray-600">Blog em Construção</h2>
         <p className="text-gray-500">Esta página usará as configurações do Admin em breve.</p>
         <button onClick={() => navigate('home')} className="mt-4 text-blue-600 hover:underline">Voltar</button>
       </div>
     </div>
  );

  // ROTEADOR
  return (
    <div className="font-sans text-gray-800 bg-white">
      {isAdmin && currentPage === 'admin' ? (
        <AdminPage />
      ) : (
        <>
          <Header />
          <main>
            {currentPage === 'home' && <HomePage />}
            {currentPage === 'kids' && <KidsPage />}
            {currentPage === 'adults' && <AdultsPage />}
            {currentPage === 'seniors' && <SeniorsPage />}
            {currentPage === 'agenda' && <AgendaPage />}
            {currentPage === 'blog' && <BlogPage />}
          </main>
          <Footer />
        </>
      )}
    </div>
  );
};

export default App;
