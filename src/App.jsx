import React, { useState, useMemo } from 'react';
import { 
  ShoppingBag, Search, Heart, User, Home, Menu, X, Plus, Minus, 
  ChevronRight, LogOut, MapPin, CreditCard, Star, Filter, QrCode, 
  CheckCircle, Edit2, Save, Eye, EyeOff, FileText, Smartphone, 
  Clock, Package, ArrowLeft, Trash2, AlertTriangle, Calendar, Moon, Sun, Loader
} from 'lucide-react';

// --- UTILIDADES ---
const getExpiryDate = (daysFromNow) => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toLocaleDateString('es-PE', { day: '2-digit', month: 'short' }); 
};

// --- DATOS (MOCK DATA) ---
const CATEGORIES = [
  { id: 'all', name: 'Todo', icon: '🛒' },
  { id: 'expiring', name: 'Próx. Vencer', icon: '⚠️' }, 
  { id: 'abarrotes', name: 'Abarrotes', icon: '🥫' },
  { id: 'bebidas', name: 'Bebidas', icon: '🥤' },
  { id: 'carnes', name: 'Carnes', icon: '🥩' },
  { id: 'frutas', name: 'Frutas', icon: '🍎' },
  { id: 'verduras', name: 'Verduras', icon: '🥦' },
  { id: 'lacteos', name: 'Lácteos', icon: 'milk' },
  { id: 'limpieza', name: 'Limpieza', icon: '✨' },
  { id: 'snacks', name: 'Snacks', icon: 'chips' },
  { id: 'cuidado', name: 'Cuidado', icon: '🧼' },
  { id: 'panaderia', name: 'Panadería', icon: 'bread' },
];

const PRODUCTS = [
  // Abarrotes
  // EJEMPLO 1: IMAGEN REAL DE INTERNET
  { id: 9, name: 'Arroz Costeño 750g', price: 4.80, category: 'abarrotes', image: 'https://plazavea.vteximg.com.br/arquivos/ids/274026-450-450/20192737.jpg', rating: 4.8, desc: 'Arroz extra graneado superior.', daysUntilExpiry: 180 },
  // EJEMPLO 2: OTRA IMAGEN REAL
  { id: 10, name: 'Aceite Primor 1L', price: 12.50, category: 'abarrotes', image: 'https://wongfood.vtexassets.com/arquivos/ids/548624/Aceite-Vegetal-Premium-Primor-1-L-1-24021.jpg', rating: 4.9, desc: 'Aceite vegetal puro y saludable.', daysUntilExpiry: 365 },
  // EJEMPLO 3: EMOJI (Sigue funcionando igual)
  { id: 11, name: 'Atún Florida', price: 6.20, category: 'abarrotes', image: '🐟', rating: 4.7, desc: 'Filete de atún en aceite vegetal.', daysUntilExpiry: 720 },
  { id: 12, name: 'Fideos Don Vittorio', price: 3.50, category: 'abarrotes', image: '🍝', rating: 4.6, desc: 'Spaghetti 500g, cocción 10min.', daysUntilExpiry: 240 },
  { id: 13, name: 'Azúcar Rubia 1kg', price: 4.20, category: 'abarrotes', image: '🥡', rating: 4.5, desc: 'Azúcar doméstica rubia selecta.', daysUntilExpiry: 500 },
  { id: 28, name: 'Lentejas Costeño 500g', price: 4.50, category: 'abarrotes', image: '🍲', rating: 4.6, desc: 'Lentejas bebé seleccionadas.', daysUntilExpiry: 365 },
  { id: 29, name: 'Avena 3 Ositos', price: 3.20, category: 'abarrotes', image: '🥣', rating: 4.8, desc: 'Avena precocida tradicional.', daysUntilExpiry: 240 },
  { id: 30, name: 'Sal de Mesa Marina', price: 1.50, category: 'abarrotes', image: '🧂', rating: 4.5, desc: 'Sal yodada para cocina.', daysUntilExpiry: 900 },

  // Bebidas
  { id: 14, name: 'Coca Cola 1.5L', price: 7.50, category: 'bebidas', image: '🥤', rating: 4.9, desc: 'Sabor original, botella retornable.', daysUntilExpiry: 90 },
  { id: 15, name: 'Inca Kola 1.5L', price: 7.50, category: 'bebidas', image: '🟡', rating: 4.9, desc: 'El sabor del Perú que combina con todo.', daysUntilExpiry: 90 },
  { id: 16, name: 'Agua San Luis 2.5L', price: 3.50, category: 'bebidas', image: '💧', rating: 4.6, desc: 'Agua mineral sin gas, botella familiar.', daysUntilExpiry: 120 },
  { id: 17, name: 'Cerveza Pilsen 6pack', price: 24.90, category: 'bebidas', image: '🍺', rating: 4.8, desc: 'Reunión de amigos, latas 355ml.', daysUntilExpiry: 45 },
  { id: 31, name: 'Sporade Tropical', price: 2.50, category: 'bebidas', image: '⚡', rating: 4.7, desc: 'Bebida rehidratante 500ml.', daysUntilExpiry: 180 },
  { id: 32, name: 'Cifrut Citrus Punch', price: 2.00, category: 'bebidas', image: '🍊', rating: 4.4, desc: 'Bebida sabor citrus 500ml.', daysUntilExpiry: 120 },
  { id: 33, name: 'San Mateo con Gas', price: 2.80, category: 'bebidas', image: '💧', rating: 4.8, desc: 'Agua mineral de manantial 600ml.', daysUntilExpiry: 180 },

  // Carnes
  { id: 41, name: 'Pollo Entero Kg', price: 9.50, category: 'carnes', image: '🍗', rating: 4.8, desc: 'Pollo fresco del día sin menudencia.', daysUntilExpiry: 2 },
  { id: 42, name: 'Carne Molida Especial', price: 14.90, category: 'carnes', image: '🥩', rating: 4.7, desc: 'Ideal para tallarines y guisos.', daysUntilExpiry: 2 },
  { id: 43, name: 'Hot Dog San Fernando', price: 5.90, category: 'carnes', image: '🌭', rating: 4.6, desc: 'Paquete de 5 unidades.', daysUntilExpiry: 30 },

  // Limpieza
  { id: 18, name: 'Detergente Bolívar', price: 14.50, category: 'limpieza', image: '👕', rating: 4.7, desc: 'Bolsa 900g con partículas activas.', daysUntilExpiry: 1000 },
  { id: 37, name: 'Lejía Clorox 1L', price: 4.90, category: 'limpieza', image: '🧴', rating: 4.8, desc: 'Desinfectante y blanqueador.', daysUntilExpiry: 365 },
  { id: 38, name: 'Suavizante Downy', price: 8.50, category: 'limpieza', image: '🌸', rating: 4.9, desc: 'Aroma floral duradero 800ml.', daysUntilExpiry: 365 },

  // Snacks
  { id: 21, name: 'Papas Lays Clásicas', price: 6.50, category: 'snacks', image: '🥔', rating: 4.7, desc: 'Bolsa grande 160g, hojuelas fritas.', daysUntilExpiry: 5 }, 
  { id: 22, name: 'Galletas Oreo', price: 2.50, category: 'snacks', image: '🍪', rating: 4.8, desc: 'Paquete original x6 unidades.', daysUntilExpiry: 180 },
  { id: 34, name: 'Galletas Morochas', price: 1.20, category: 'snacks', image: '🍫', rating: 4.9, desc: 'Galletas bañadas en chocolate.', daysUntilExpiry: 180 },
  { id: 35, name: 'Ritz Taco', price: 3.50, category: 'snacks', image: '🍘', rating: 4.7, desc: 'Galletas saladas con queso.', daysUntilExpiry: 210 },
  { id: 36, name: 'Cuates Picante', price: 1.00, category: 'snacks', image: '🌶️', rating: 4.5, desc: 'Tortillas de maíz picantes.', daysUntilExpiry: 90 },

  // Cuidado Personal
  { id: 39, name: 'Desodorante Rexona', price: 10.90, category: 'cuidado', image: '💪', rating: 4.7, desc: 'Protección 48h en aerosol.', daysUntilExpiry: 730 },
  { id: 40, name: 'Jabón Líquido Aval', price: 6.90, category: 'cuidado', image: '🤲', rating: 4.6, desc: 'Aroma glicerina y limón.', daysUntilExpiry: 500 },

  // Lácteos
  { id: 4, name: 'Leche Gloria 1L', price: 5.80, category: 'lacteos', image: '🥛', rating: 4.9, desc: 'Leche evaporada entera, tarro azul.', daysUntilExpiry: 60 },
  { id: 7, name: 'Queso Edam 200g', price: 14.20, category: 'lacteos', image: '🧀', rating: 4.8, desc: 'Queso laminado sabor suave.', daysUntilExpiry: 3 }, 
  { id: 27, name: 'Yogurt Fresa 1L', price: 6.90, category: 'lacteos', image: '🍓', rating: 4.5, desc: 'Yogurt bebible parcialmente descremado.', daysUntilExpiry: 6 }, 
  
  // Frutas y Verduras
  { id: 1, name: 'Manzanas Rojas Kg', price: 6.50, category: 'frutas', image: '🍎', rating: 4.8, desc: 'Frescas y crujientes, paquete de 1kg.', daysUntilExpiry: 10 },
  { id: 2, name: 'Plátano de Seda Kg', price: 4.20, category: 'frutas', image: '🍌', rating: 4.5, desc: 'Importados de la selva, dulces.', daysUntilExpiry: 4 }, 
  { id: 44, name: 'Mandarina sin Pepa Kg', price: 4.50, category: 'frutas', image: '🍊', rating: 4.8, desc: 'Dulces y fáciles de pelar.', daysUntilExpiry: 7 },
  { id: 3, name: 'Brócoli Entero', price: 5.00, category: 'verduras', image: '🥦', rating: 4.7, desc: 'Cultivo 100% orgánico sin pesticidas.', daysUntilExpiry: 5 }, 
  { id: 6, name: 'Zanahorias Kg', price: 3.50, category: 'verduras', image: '🥕', rating: 4.4, desc: 'Ideales para jugos y ensaladas.', daysUntilExpiry: 14 },
  { id: 45, name: 'Tomate Italiano Kg', price: 3.80, category: 'verduras', image: '🍅', rating: 4.5, desc: 'Rojos y firmes para ensalada.', daysUntilExpiry: 5 },
  
  // Panadería
  { id: 5, name: 'Pan Ciabatta x10', price: 4.50, category: 'panaderia', image: '🥖', rating: 4.6, desc: 'Horneado esta mañana, crocante.', daysUntilExpiry: 1 }, 
];

// --- COMPONENTES UI BASE ---

const Button = ({ children, onClick, variant = 'primary', className = '', fullWidth = false, disabled = false, type="button", isDarkMode }) => {
  const baseStyle = "py-3 px-4 rounded-xl font-semibold transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-orange-500 text-white shadow-lg shadow-orange-500/30 hover:bg-orange-600",
    secondary: isDarkMode 
      ? "bg-gray-800 text-white border border-gray-700 hover:bg-gray-700" 
      : "bg-white text-gray-800 border border-gray-200 hover:bg-gray-50",
    ghost: "text-orange-500 hover:bg-orange-50/10",
    outline: "border-2 border-orange-500 text-orange-500 hover:bg-orange-50/10",
    danger: isDarkMode ? "bg-red-900/30 text-red-400 hover:bg-red-900/50" : "bg-red-50 text-red-500 hover:bg-red-100",
    yape: "bg-[#742284] text-white shadow-lg shadow-purple-500/30 hover:bg-[#611d6e]",
    plin: "bg-[#00c6d2] text-white shadow-lg shadow-cyan-500/30 hover:bg-[#00b0ba]"
  };
  
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${baseStyle} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}>
      {children}
    </button>
  );
};

const Input = ({ type = "text", placeholder, value, onChange, icon: Icon, readonly = false, className = "", required = false, name, maxLength, inputMode, isDarkMode, rightIcon }) => (
  <div className={`relative w-full ${className}`}>
    {Icon && <Icon className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} />}
    <input
      type={type} name={name} readOnly={readonly} required={required} placeholder={placeholder} value={value} onChange={onChange} maxLength={maxLength} inputMode={inputMode}
      className={`w-full rounded-xl py-3 ${Icon ? 'pl-10' : 'pl-4'} ${rightIcon ? 'pr-10' : 'pr-4'} focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all ${
        readonly ? 'cursor-default' : ''
      } ${
        isDarkMode 
          ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' 
          : 'bg-gray-50 border border-gray-200 text-gray-800 placeholder-gray-400'
      }`}
    />
    {rightIcon && <div className="absolute right-3 top-1/2 transform -translate-y-1/2">{rightIcon}</div>}
  </div>
);

// --- COMPONENTES DE VISTA ---

const LoginView = ({ onLogin, isDarkMode }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) return;
    if (isRegister && !formData.name) return;
    onLogin({ name: isRegister ? formData.name : 'Usuario Registrado', email: formData.email });
  };
  
  return (
    <div className={`flex flex-col h-full p-6 justify-center animate-fadeIn ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="text-center mb-8">
        <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl ${isDarkMode ? 'bg-gray-800' : 'bg-orange-100'}`}>🛍️</div>
        <h1 className={`text-3xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Happy Shop</h1>
        <p className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>Tu minimarket favorito en tu bolsillo</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        {isRegister && <Input name="name" placeholder="Nombre completo" icon={User} value={formData.name} onChange={handleChange} required isDarkMode={isDarkMode} />}
        <Input name="email" placeholder="Correo electrónico" type="email" icon={User} value={formData.email} onChange={handleChange} required isDarkMode={isDarkMode} />
        <Input name="password" placeholder="Contraseña" type="password" icon={LogOut} value={formData.password} onChange={handleChange} required isDarkMode={isDarkMode} />
        <Button fullWidth type="submit">{isRegister ? 'Crear Cuenta' : 'Iniciar Sesión'}</Button>
      </form>
      <div className="text-center mt-4">
        <button onClick={() => setIsRegister(!isRegister)} className="text-sm text-gray-500 hover:text-orange-500 font-medium">
          {isRegister ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
        </button>
      </div>
    </div>
  );
};

const ProductCard = ({ product, onAdd, onToggleFav, isFav, isDarkMode }) => {
  const isExpiringSoon = product.daysUntilExpiry <= 7;
  const expiryColor = isExpiringSoon 
    ? (isDarkMode ? 'bg-red-900/30 text-red-400 border-red-900' : 'bg-red-50 text-red-600 border-red-100')
    : (isDarkMode ? 'bg-green-900/30 text-green-400 border-green-900' : 'bg-green-50 text-green-600 border-green-100');

  // Lógica mejorada para detectar si es URL o Emoji
  const isUrl = product.image.startsWith('http');

  return (
    <div className={`p-4 rounded-2xl shadow-sm border flex flex-col relative group transition-colors ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}>
      <button onClick={() => onToggleFav(product.id)} className={`absolute top-3 right-3 p-2 rounded-full transition-colors z-10 ${
          isFav ? (isDarkMode ? 'bg-red-900/30 text-red-500' : 'bg-red-50 text-red-500') : (isDarkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-400')
        }`}>
        <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
      </button>
      
      {/* CONTENEDOR DE IMAGEN MEJORADO */}
      <div className={`h-32 flex items-center justify-center rounded-xl mb-3 overflow-hidden group-hover:scale-105 transition-transform duration-300 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
        {isUrl ? (
          <img src={product.image} alt={product.name} className="w-full h-full object-contain mix-blend-multiply" />
        ) : (
          <span className="text-5xl">{product.image}</span>
        )}
      </div>
      
      <div className="flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-1">
          <span className="text-xs font-medium text-orange-500 bg-orange-500/10 px-2 py-0.5 rounded-md uppercase tracking-wide">{product.category}</span>
          <div className="flex items-center text-yellow-400 text-xs font-bold"><Star className="w-3 h-3 fill-current mr-0.5" /> {product.rating}</div>
        </div>
        <h3 className={`font-bold mb-1 line-clamp-1 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{product.name}</h3>
        <p className={`text-xs mb-2 line-clamp-2 min-h-[2.5em] ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{product.desc}</p>
        <div className={`mb-3 inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded-full border font-medium w-fit ${expiryColor}`}>
          <Calendar className="w-3 h-3" /><span>Vence: {getExpiryDate(product.daysUntilExpiry)}</span>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>S/ {product.price.toFixed(2)}</span>
          <button onClick={() => onAdd(product)} className="bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-lg transition-colors shadow-md shadow-orange-500/20">
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

const HomeView = ({ products, addToCart, toggleFav, favorites, onSearchClick, user, isDarkMode }) => {
  const [selectedCat, setSelectedCat] = useState('all');
  const filtered = useMemo(() => {
    if (selectedCat === 'all') return products;
    if (selectedCat === 'expiring') return products.filter(p => p.daysUntilExpiry <= 7);
    return products.filter(p => p.category === selectedCat);
  }, [products, selectedCat]);

  return (
    <div className="pb-24 animate-fadeIn">
      <div className={`p-6 pb-4 sticky top-0 z-10 shadow-sm transition-colors ${isDarkMode ? 'bg-gray-900 border-b border-gray-800' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Hola, {user?.name?.split(' ')[0] || 'Vecino'} 👋</p>
            <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Happy Shop Market</h2>
          </div>
          <div className="w-10 h-10 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center text-xl border border-orange-200 font-bold uppercase">{user?.name?.[0] || 'U'}</div>
        </div>
        <div onClick={onSearchClick} className="cursor-pointer">
          <Input placeholder="Buscar arroz, leche, aceite..." icon={Search} readonly className="pointer-events-none" isDarkMode={isDarkMode} />
        </div>
      </div>
      <div className="px-6 mt-4">
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button key={cat.id} onClick={() => setSelectedCat(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                selectedCat === cat.id 
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25' 
                  : cat.id === 'expiring' 
                    ? (isDarkMode ? 'bg-red-900/20 text-red-400 border border-red-900' : 'bg-red-50 text-red-600 border border-red-100')
                    : (isDarkMode ? 'bg-gray-800 text-gray-300 border border-gray-700' : 'bg-white text-gray-600 border border-gray-200')
              }`}
            >
              <span>{cat.icon}</span><span className="font-medium text-sm">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="px-6 grid grid-cols-2 gap-4">
        {filtered.length > 0 ? (
          filtered.map(p => <ProductCard key={p.id} product={p} onAdd={addToCart} onToggleFav={toggleFav} isFav={favorites.includes(p.id)} isDarkMode={isDarkMode} />)
        ) : (
          <div className="col-span-2 py-10 text-center text-gray-400"><p>No se encontraron productos.</p></div>
        )}
      </div>
    </div>
  );
};

const SearchView = ({ products, addToCart, toggleFav, favorites, isDarkMode }) => {
  const [query, setQuery] = useState('');
  const results = useMemo(() => {
    if (!query) return [];
    return products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
  }, [query, products]);

  return (
    <div className={`p-6 pb-24 min-h-full animate-fadeIn ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <h2 className={`text-2xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Explorar</h2>
      <div className="flex gap-2 mb-6">
        <Input placeholder="¿Qué necesitas hoy?" icon={Search} value={query} onChange={(e) => setQuery(e.target.value)} autoFocus isDarkMode={isDarkMode} />
        <button className={`p-3 rounded-xl border ${isDarkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-200 text-gray-600'}`}><Filter className="w-5 h-5" /></button>
      </div>
      {query === '' ? (
        <div className="text-center text-gray-400 mt-20"><Search className="w-16 h-16 mx-auto mb-4 opacity-20" /><p>Escribe para buscar productos...</p></div>
      ) : results.length === 0 ? (
        <div className="text-center text-gray-500 mt-10"><p>No encontramos productos que coincidan.</p></div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {results.map(p => <ProductCard key={p.id} product={p} onAdd={addToCart} onToggleFav={toggleFav} isFav={favorites.includes(p.id)} isDarkMode={isDarkMode} />)}
        </div>
      )}
    </div>
  );
};

const CartView = ({ cart, updateQty, total, clearCart, addOrder, isDarkMode }) => {
  const [step, setStep] = useState('cart'); 
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [cardData, setCardData] = useState({ number: '', expiry: '', cvv: '', holder: '' });
  const [docType, setDocType] = useState('boleta'); 
  const [docData, setDocData] = useState({ number: '', name: '' });
  const [lastTotal, setLastTotal] = useState(0); 

  const handleCardNumber = (e) => setCardData({ ...cardData, number: e.target.value.replace(/\D/g, '').slice(0, 16) });
  const handleExpiry = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 3) value = value.slice(0, 2) + '/' + value.slice(2, 4);
    setCardData({ ...cardData, expiry: value.slice(0, 5) });
  };
  const handleCVV = (e) => setCardData({ ...cardData, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) });
  const handleDocNumber = (e) => {
    const limit = docType === 'boleta' ? 8 : 11;
    setDocData({ ...docData, number: e.target.value.replace(/\D/g, '').slice(0, limit) });
  };
  
  const handlePayment = () => {
    const currentTotal = total; 
    setLastTotal(currentTotal); 
    
    setTimeout(() => {
      const now = new Date();
      addOrder({
        id: Math.floor(Math.random() * 10000).toString(),
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), 
        status: 'En camino',
        total: currentTotal, 
        itemsCount: cart.length,
        method: paymentMethod
      });
      setStep('success');
      clearCart();
    }, 2000);
  };

  if (step === 'success') {
    return (
      <div className={`flex flex-col h-full items-center justify-center p-6 animate-fadeIn text-center ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-500"><CheckCircle className="w-12 h-12" /></div>
        <h2 className={`text-2xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>¡Pedido Realizado!</h2>
        <p className="text-gray-500 mb-2">Gracias por tu compra.</p>
        <div className={`p-4 rounded-xl text-xs text-left mb-8 w-full max-w-xs ${isDarkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-50 text-gray-600'}`}>
          <p className={`font-bold mb-1 border-b pb-1 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>COMPROBANTE ELECTRÓNICO</p>
          <p>Tipo: {docType.toUpperCase()}</p>
          <p>{docType === 'boleta' ? 'DNI' : 'RUC'}: {docData.number || '00000000'}</p>
          <p>Titular: {docData.name || 'Cliente Genérico'}</p>
          {/* Usamos lastTotal para que no salga 0.00 */}
          <p className="mt-2 text-right font-bold text-orange-500 text-sm">Total: S/ {lastTotal.toFixed(2)}</p>
        </div>
        <Button onClick={() => setStep('cart')} fullWidth>Volver a la Tienda</Button>
      </div>
    );
  }

  if (step === 'payment') {
    return (
      <div className={`flex flex-col h-full animate-fadeIn ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
        <div className={`p-6 shadow-sm sticky top-0 z-10 flex items-center gap-2 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'}`}>
           <button onClick={() => setStep('cart')} className={`p-1 rounded-full ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}><ChevronRight className="w-6 h-6 rotate-180" /></button>
           <h2 className="text-xl font-bold">Checkout</h2>
        </div>
        <div className="p-6 space-y-6 overflow-y-auto pb-32">
          <div className={`p-5 rounded-2xl shadow-sm border ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
            <h3 className={`font-bold mb-4 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}><FileText className="w-5 h-5 text-orange-500" /> Comprobante de Pago</h3>
            <div className={`flex p-1 rounded-xl mb-4 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
              <button className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${docType === 'boleta' ? (isDarkMode ? 'bg-gray-700 text-orange-500 shadow-sm' : 'bg-white text-orange-500 shadow-sm') : 'text-gray-500'}`} onClick={() => setDocType('boleta')}>Boleta (DNI)</button>
              <button className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${docType === 'factura' ? (isDarkMode ? 'bg-gray-700 text-orange-500 shadow-sm' : 'bg-white text-orange-500 shadow-sm') : 'text-gray-500'}`} onClick={() => setDocType('factura')}>Factura (RUC)</button>
            </div>
            <div className="space-y-3">
              <Input placeholder={docType === 'boleta' ? "Número de DNI" : "Número de RUC"} value={docData.number} onChange={handleDocNumber} inputMode="numeric" icon={FileText} isDarkMode={isDarkMode} />
              <Input placeholder={docType === 'boleta' ? "Nombre Completo" : "Razón Social"} value={docData.name} onChange={(e) => setDocData({...docData, name: e.target.value})} icon={User} isDarkMode={isDarkMode} />
            </div>
          </div>
          <div className={`p-4 rounded-2xl shadow-sm border ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
            <h3 className="text-sm text-gray-500 mb-2">Total a pagar</h3>
            <p className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>S/ {total.toFixed(2)}</p>
          </div>
          <h3 className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Método de Pago</h3>
          <div className="grid grid-cols-2 gap-4">
             <Button variant={paymentMethod === 'yape' ? 'yape' : 'secondary'} onClick={() => setPaymentMethod('yape')} isDarkMode={isDarkMode}>Yape</Button>
             <Button variant={paymentMethod === 'plin' ? 'plin' : 'secondary'} onClick={() => setPaymentMethod('plin')} isDarkMode={isDarkMode}>Plin</Button>
             <Button variant={paymentMethod === 'card' ? 'primary' : 'secondary'} onClick={() => setPaymentMethod('card')} className="col-span-2" isDarkMode={isDarkMode}><CreditCard className="w-5 h-5" /> Tarjeta Crédito/Débito</Button>
          </div>
          {(paymentMethod === 'yape' || paymentMethod === 'plin') && (
             <div className={`p-6 rounded-2xl shadow-sm border flex flex-col items-center text-center animate-fadeIn ${isDarkMode ? 'bg-gray-900 border-gray-800 text-white' : 'bg-white border-gray-100'}`}>
                <p className="text-sm font-medium mb-4">Escanea el QR</p>
                <div className="bg-white p-2 rounded-xl border-2 border-gray-100 mb-4">
                  <img src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=HappyShopPago-${total}-${paymentMethod}`} alt="QR Pago" className="w-40 h-40" />
                </div>
                <p className="text-xs text-gray-400">O yapea al número: <span className="font-bold">987 654 321</span></p>
             </div>
          )}
          {paymentMethod === 'card' && (
            <div className={`p-6 rounded-2xl shadow-sm border space-y-4 animate-fadeIn ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
               <Input placeholder="Número de Tarjeta" icon={CreditCard} value={cardData.number} onChange={handleCardNumber} inputMode="numeric" maxLength={16} isDarkMode={isDarkMode} />
               <div className="flex gap-4">
                 <Input placeholder="MM/YY" className="w-1/2" value={cardData.expiry} onChange={handleExpiry} inputMode="numeric" maxLength={5} isDarkMode={isDarkMode} />
                 <Input placeholder="CVV" className="w-1/2" value={cardData.cvv} onChange={handleCVV} type="password" inputMode="numeric" maxLength={4} isDarkMode={isDarkMode} />
               </div>
               <Input placeholder="Titular de la tarjeta" value={cardData.holder} onChange={(e) => setCardData({...cardData, holder: e.target.value.toUpperCase()})} isDarkMode={isDarkMode} />
            </div>
          )}
        </div>
        <div className={`fixed bottom-20 left-0 w-full p-6 border-t rounded-t-3xl ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
           <Button fullWidth disabled={!paymentMethod} onClick={handlePayment}>{paymentMethod ? `Pagar S/ ${total.toFixed(2)}` : 'Selecciona un método'}</Button>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col h-full animate-fadeIn ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <div className={`p-6 shadow-sm sticky top-0 z-10 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'}`}>
        <h2 className="text-2xl font-bold">Tu Carrito</h2>
        <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{cart.length} items seleccionados</p>
      </div>
      <div className="flex-1 overflow-y-auto p-6 space-y-4 pb-40">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400"><ShoppingBag className="w-16 h-16 mb-4 opacity-20" /><p>Tu carrito está vacío</p></div>
        ) : (
          cart.map(item => (
            <div key={item.id} className={`p-4 rounded-2xl shadow-sm border flex gap-4 ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
              <div className={`w-20 h-20 rounded-xl flex items-center justify-center text-3xl ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                {/* Lógica para mostrar imagen real o emoji en el carrito */}
                {item.image.startsWith('http') ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                ) : (
                  item.image
                )}
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{item.name}</h3>
                  {/* --- AQUI AGREGAMOS LA DESCRIPCION EN EL CARRITO --- */}
                  <p className={`text-xs mb-1 line-clamp-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{item.desc}</p>
                  <span className="text-orange-500 font-bold">S/ {item.price.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => updateQty(item.id, -1)} className={`w-8 h-8 rounded-full flex items-center justify-center ${isDarkMode ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-600'}`}><Minus className="w-4 h-4" /></button>
                  <span className={`font-semibold w-4 text-center ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)} className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600"><Plus className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      {cart.length > 0 && (
        <div className={`fixed bottom-20 left-0 w-full p-6 border-t rounded-t-3xl shadow-lg ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
          <div className="flex justify-between items-center mb-4"><span className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>Total a Pagar</span><span className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>S/ {total.toFixed(2)}</span></div>
          <Button fullWidth onClick={() => setStep('payment')}>Proceder al Pago</Button>
        </div>
      )}
    </div>
  );
};

const AccountView = ({ favorites, products, onLogout, address, setAddress, user, orders, savedCards, addCard, removeCard, isDarkMode, toggleDarkMode }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempAddress, setTempAddress] = useState(address);
  const [view, setView] = useState('main'); 
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCard, setNewCard] = useState({ number: '', expiry: '', cvv: '', holder: '' });

  const handleSave = () => { setAddress(tempAddress); setIsEditing(false); };
  const handleCardNumber = (e) => setNewCard({ ...newCard, number: e.target.value.replace(/\D/g, '').slice(0, 16) });
  const handleExpiry = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 3) value = value.slice(0, 2) + '/' + value.slice(2, 4);
    setNewCard({ ...newCard, expiry: value.slice(0, 5) });
  };
  const handleCVV = (e) => setNewCard({ ...newCard, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) });
  const handleSaveCard = () => {
     if (newCard.number.length < 16) { alert("Datos incompletos"); return; }
     addCard({ ...newCard, id: Date.now(), type: 'Visa' }); setIsAddingCard(false); setNewCard({ number: '', expiry: '', cvv: '', holder: '' });
  };

  const commonHeader = (title) => (
    <div className={`p-6 shadow-sm sticky top-0 z-10 flex items-center gap-2 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'}`}>
       <button onClick={() => setView('main')} className={`p-1 rounded-full ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}><ArrowLeft className="w-6 h-6" /></button>
       <h2 className="text-xl font-bold">{title}</h2>
    </div>
  );

  if (view === 'methods') {
      return (
        <div className={`flex flex-col h-full animate-fadeIn ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
          {commonHeader("Mis Tarjetas")}
          <div className="p-6 space-y-4 pb-24">
            {savedCards.length === 0 && !isAddingCard ? (
              <div className="flex flex-col items-center justify-center h-48 text-gray-400"><CreditCard className="w-16 h-16 mb-4 opacity-20" /><p>No tienes tarjetas guardadas</p></div>
            ) : (
              savedCards.map(card => (
                <div key={card.id} className="bg-gradient-to-r from-gray-700 to-gray-900 text-white p-5 rounded-2xl shadow-lg relative group overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 opacity-10"><CreditCard className="w-24 h-24" /></div>
                  <div className="flex justify-between items-start mb-6"><span className="text-xs font-bold tracking-widest opacity-70">TARJETA</span><button onClick={() => removeCard(card.id)} className="p-1.5 bg-white/10 rounded-full hover:bg-red-500/20"><Trash2 className="w-4 h-4" /></button></div>
                  <p className="text-2xl font-bold tracking-widest mb-4">**** **** **** {card.number.slice(-4)}</p>
                  <div className="flex justify-between items-end"><div><p className="text-[10px] opacity-70 mb-0.5">TITULAR</p><p className="font-medium text-sm">{card.holder.toUpperCase()}</p></div><div><p className="text-[10px] opacity-70 mb-0.5 text-right">EXPIRA</p><p className="font-medium text-sm">{card.expiry}</p></div></div>
                </div>
              ))
            )}
            {!isAddingCard ? (
              <Button fullWidth onClick={() => setIsAddingCard(true)}><Plus className="w-5 h-5" /> Agregar Nueva Tarjeta</Button>
            ) : (
              <div className={`p-5 rounded-2xl shadow-sm border space-y-4 animate-fadeIn ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
                 <h3 className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Nueva Tarjeta</h3>
                 <Input placeholder="Número de Tarjeta" icon={CreditCard} value={newCard.number} onChange={handleCardNumber} inputMode="numeric" maxLength={16} isDarkMode={isDarkMode} />
                 <div className="flex gap-4">
                   <Input placeholder="MM/YY" className="w-1/2" value={newCard.expiry} onChange={handleExpiry} inputMode="numeric" maxLength={5} isDarkMode={isDarkMode} />
                   <Input placeholder="CVV" className="w-1/2" value={newCard.cvv} onChange={handleCVV} type="password" inputMode="numeric" maxLength={4} isDarkMode={isDarkMode} />
                 </div>
                 <Input placeholder="Titular" value={newCard.holder} onChange={(e) => setNewCard({...newCard, holder: e.target.value.toUpperCase()})} isDarkMode={isDarkMode} />
                 <div className="flex gap-3 pt-2">
                   <Button variant="secondary" fullWidth onClick={() => setIsAddingCard(false)} isDarkMode={isDarkMode}>Cancelar</Button>
                   <Button fullWidth onClick={handleSaveCard}>Guardar</Button>
                 </div>
              </div>
            )}
          </div>
        </div>
      );
  }

  if (view === 'orders') {
    return (
      <div className={`flex flex-col h-full animate-fadeIn ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
        {commonHeader("Mis Pedidos")}
        <div className="p-6 space-y-4 pb-24">
          {orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400"><Package className="w-16 h-16 mb-4 opacity-20" /><p>Aún no has realizado pedidos</p></div>
          ) : (
            orders.map((order, i) => (
              <div key={i} className={`p-5 rounded-2xl shadow-sm border ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
                <div className="flex justify-between items-start mb-3">
                   <div>
                      <p className="text-xs text-gray-400 mb-1">Orden #{order.id}</p>
                      <p className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>S/ {order.total.toFixed(2)}</p>
                   </div>
                   <div className={`px-3 py-1 rounded-full text-xs font-bold ${order.status === 'Entregado' ? (isDarkMode ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-600') : (isDarkMode ? 'bg-orange-900/30 text-orange-400' : 'bg-orange-100 text-orange-600')}`}>{order.status}</div>
                </div>
                <div className={`flex justify-between text-sm border-t pt-3 ${isDarkMode ? 'border-gray-800 text-gray-400' : 'border-gray-100 text-gray-500'}`}>
                   <span className="flex items-center gap-1"><Clock className="w-3 h-3"/> {order.date} - {order.time}</span>
                   <span>{order.itemsCount} productos</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`p-6 pb-24 min-h-full animate-fadeIn ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <h2 className={`text-2xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Mi Cuenta</h2>
      <div className={`p-6 rounded-2xl shadow-sm border flex items-center gap-4 mb-6 ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
        <div className="w-16 h-16 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center text-2xl border-2 border-orange-200 font-bold uppercase">{user?.name?.[0] || 'U'}</div>
        <div><h3 className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{user?.name || 'Usuario Feliz'}</h3><p className="text-gray-500 text-sm">{user?.email || 'usuario@happyshop.com'}</p></div>
      </div>
      <div className={`p-4 rounded-xl border mb-6 shadow-sm ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
         <div className="flex justify-between items-center mb-3">
           <div className={`flex items-center gap-2 font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}><MapPin className="w-5 h-5 text-orange-500" /> Dirección de Entrega</div>
           {!isEditing ? (<button onClick={() => setIsEditing(true)} className="text-orange-500 hover:text-orange-600"><Edit2 className="w-4 h-4" /></button>) : (<button onClick={handleSave} className="text-green-500 hover:text-green-600"><Save className="w-4 h-4" /></button>)}
         </div>
         {isEditing ? (
           <div className="animate-fadeIn"><Input value={tempAddress} onChange={(e) => setTempAddress(e.target.value)} placeholder="Ingresa tu dirección exacta" autoFocus isDarkMode={isDarkMode} /><p className="text-xs text-gray-400 mt-2">Guardar para confirmar.</p></div>
         ) : (<p className="text-gray-500 text-sm pl-7">{address || "No tienes dirección guardada."}</p>)}
      </div>
      <div className="mb-6">
        <button onClick={toggleDarkMode} className={`w-full p-4 rounded-xl flex items-center justify-between border transition-colors ${isDarkMode ? 'bg-gray-900 border-gray-800 hover:bg-gray-800 text-white' : 'bg-white border-gray-100 hover:bg-gray-50 text-gray-700'}`}>
          <div className="flex items-center gap-3"><div className={`p-2 rounded-lg ${isDarkMode ? 'bg-gray-800 text-purple-400' : 'bg-purple-50 text-purple-500'}`}>{isDarkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}</div><span className="font-medium">Modo Oscuro</span></div>
          <div className={`w-12 h-6 rounded-full p-1 transition-colors ${isDarkMode ? 'bg-purple-600' : 'bg-gray-200'}`}><div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`} /></div>
        </button>
      </div>
      <div className="space-y-3 mb-8">
        <button onClick={() => setView('orders')} className={`w-full p-4 rounded-xl flex items-center justify-between border transition-colors ${isDarkMode ? 'bg-gray-900 border-gray-800 hover:bg-gray-800 text-white' : 'bg-white border-gray-100 hover:bg-gray-50 text-gray-700'}`}>
          <div className="flex items-center gap-3"><div className={`p-2 rounded-lg ${isDarkMode ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-600'}`}><ShoppingBag className="w-5 h-5" /></div><span className="font-medium">Historial de Pedidos</span></div><ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
        <button onClick={() => setView('methods')} className={`w-full p-4 rounded-xl flex items-center justify-between border transition-colors ${isDarkMode ? 'bg-gray-900 border-gray-800 hover:bg-gray-800 text-white' : 'bg-white border-gray-100 hover:bg-gray-50 text-gray-700'}`}>
          <div className="flex items-center gap-3"><div className={`p-2 rounded-lg ${isDarkMode ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-600'}`}><CreditCard className="w-5 h-5" /></div><span className="font-medium">Métodos de Pago</span></div><ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
      </div>
      <h3 className={`font-bold text-lg mb-4 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}><Heart className="w-5 h-5 text-red-500 fill-current" /> Favoritos ({favorites.length})</h3>
      {favorites.length > 0 ? (
        <div className={`rounded-2xl border divide-y ${isDarkMode ? 'bg-gray-900 border-gray-800 divide-gray-800' : 'bg-white border-gray-100 divide-gray-100'}`}>
          {products.filter(p => favorites.includes(p.id)).map(p => (
            <div key={p.id} className="p-3 flex items-center gap-3">
              <span className="text-2xl">{p.image}</span>
              <div className="flex-1"><p className={`font-medium text-sm ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{p.name}</p><p className="text-orange-500 font-bold text-xs">S/ {p.price.toFixed(2)}</p></div>
            </div>
          ))}
        </div>
      ) : (<p className="text-gray-400 text-sm">No tienes favoritos aún.</p>)}
      <Button variant="danger" fullWidth className="mt-8" onClick={onLogout} isDarkMode={isDarkMode}><LogOut className="w-4 h-4" /> Cerrar Sesión</Button>
    </div>
  );
};

// --- APP PRINCIPAL ---

export default function HappyShopApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null); 
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [orders, setOrders] = useState([]); 
  const [savedCards, setSavedCards] = useState([]); 
  const [address, setAddress] = useState('Av. Larco 123, Miraflores, Lima');

  const handleLogin = (userData) => { setCurrentUser(userData); setIsLoggedIn(true); };
  const handleLogout = () => { setIsLoggedIn(false); setCurrentUser(null); setCart([]); setActiveTab('home'); };
  const addOrder = (newOrder) => setOrders(prev => [newOrder, ...prev]);
  const addCard = (card) => setSavedCards([...savedCards, card]);
  const removeCard = (id) => setSavedCards(savedCards.filter(c => c.id !== id));
  const addToCart = (product) => {
    setCart(prev => {
      const exist = prev.find(item => item.id === product.id);
      if (exist) return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      return [...prev, { ...product, qty: 1 }];
    });
  };
  const updateQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) { const newQty = item.qty + delta; return newQty > 0 ? { ...item, qty: newQty } : null; }
      return item;
    }).filter(Boolean));
  };
  const clearCart = () => setCart([]);
  const toggleFav = (id) => setFavorites(prev => prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]);
  const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const appBackgroundClass = isDarkMode ? 'bg-gray-950' : 'bg-gray-50';

  if (!isLoggedIn) return <LoginView onLogin={handleLogin} isDarkMode={isDarkMode} />;

  return (
    <div className={`flex flex-col h-screen max-w-md mx-auto shadow-2xl overflow-hidden font-sans relative transition-colors duration-300 ${appBackgroundClass}`}>
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {activeTab === 'home' && <HomeView products={PRODUCTS} addToCart={addToCart} toggleFav={toggleFav} favorites={favorites} onSearchClick={() => setActiveTab('search')} user={currentUser} isDarkMode={isDarkMode} />}
        {activeTab === 'search' && <SearchView products={PRODUCTS} addToCart={addToCart} toggleFav={toggleFav} favorites={favorites} isDarkMode={isDarkMode} />}
        {activeTab === 'cart' && <CartView cart={cart} updateQty={updateQty} total={total} clearCart={clearCart} addOrder={addOrder} isDarkMode={isDarkMode} />}
        {activeTab === 'account' && <AccountView favorites={favorites} products={PRODUCTS} onLogout={handleLogout} address={address} setAddress={setAddress} user={currentUser} orders={orders} savedCards={savedCards} addCard={addCard} removeCard={removeCard} isDarkMode={isDarkMode} toggleDarkMode={() => setIsDarkMode(!isDarkMode)} />}
      </div>
      <div className={`border-t px-6 py-3 flex justify-between items-center fixed bottom-0 w-full max-w-md z-50 transition-colors ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
        {[{ id: 'home', icon: Home, label: 'Inicio' }, { id: 'search', icon: Search, label: 'Buscar' }, { id: 'cart', icon: ShoppingBag, label: 'Carrito', badge: cart.length }, { id: 'account', icon: User, label: 'Perfil' }].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex flex-col items-center gap-1 transition-colors relative ${activeTab === tab.id ? 'text-orange-500' : (isDarkMode ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600')}`}>
            <div className="relative"><tab.icon className={`w-6 h-6 ${activeTab === tab.id ? 'fill-current' : ''}`} />{tab.badge > 0 && <span className={`absolute -top-2 -right-2 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 ${isDarkMode ? 'bg-red-600 border-gray-900' : 'bg-red-500 border-white'}`}>{tab.badge}</span>}</div><span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}