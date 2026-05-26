import React, { useState, useEffect } from 'react';

// ==================== ТИПЫ ====================
interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  age?: number;
}

interface Part {
  id: number;
  name: string;
  article_number: string;
  description?: string;
  price: number;
  quantity: number;
  supplier_id: number;
  category_id: number;
  category?: Category;
  supplier?: Supplier;
  created_at?: string;
  updated_at?: string;
}

interface Category {
  id: number;
  name: string;
  description?: string;
}

interface Supplier {
  id: number;
  name: string;
  contact_email: string;
  phone: string;
  address: string;
}

// ==================== СТИЛИ ====================
const styles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: #f5f5f5;
    color: #333;
  }

  .app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .navbar {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 1rem 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  }

  .navbar h1 {
    font-size: 1.5rem;
    margin: 0;
  }

  .nav-buttons {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    justify-content: flex-end;
  }

  button {
    background: #667eea;
    color: white;
    border: none;
    padding: 0.7rem 1.5rem;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.95rem;
    transition: background 0.3s, transform 0.1s;
  }

  button:hover {
    background: #5568d3;
    transform: translateY(-2px);
  }

  button:active {
    transform: translateY(0);
  }

  button.logout {
    background: #e74c3c;
  }

  button.logout:hover {
    background: #c0392b;
  }

  button.secondary {
    background: #95a5a6;
  }

  button.secondary:hover {
    background: #7f8c8d;
  }

  button.danger {
    background: #e74c3c;
    padding: 0.5rem 1rem;
    font-size: 0.85rem;
  }

  button.danger:hover {
    background: #c0392b;
  }

  .container {
    flex: 1;
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
    width: 100%;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    margin-bottom: 1rem;
  }

  label {
    margin-bottom: 0.3rem;
    font-weight: 500;
    color: #555;
  }

  input, textarea, select {
    padding: 0.8rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 0.95rem;
    font-family: inherit;
  }

  input:focus, textarea:focus, select:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }

  textarea {
    resize: vertical;
    min-height: 80px;
  }

  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  .form-actions {
    display: flex;
    gap: 1rem;
    margin-top: 1rem;
  }

  .page {
    animation: fadeIn 0.3s ease-in;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .search-filter {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
    align-items: flex-end;
  }

  .search-filter > div {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 200px;
  }

  .search-filter input, .search-filter select {
    width: 100%;
  }

  .parts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
    margin-top: 1rem;
  }

  .part-card {
    background: white;
    border-radius: 8px;
    padding: 1.5rem;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    transition: transform 0.3s, box-shadow 0.3s;
  }

  .part-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  }

  .part-card h3 {
    color: #667eea;
    margin-bottom: 0.5rem;
    font-size: 1.1rem;
  }

  .part-card .article {
    color: #999;
    font-size: 0.85rem;
    margin-bottom: 0.5rem;
  }

  .part-card .info {
    margin: 0.5rem 0;
    color: #555;
    font-size: 0.9rem;
  }

  .part-card .price {
    font-size: 1.3rem;
    font-weight: bold;
    color: #27ae60;
    margin: 1rem 0;
  }

  .part-card .quantity {
    color: #e74c3c;
    font-weight: bold;
  }

  .part-card .quantity.available {
    color: #27ae60;
  }

  .table {
    width: 100%;
    border-collapse: collapse;
    background: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }

  .table th {
    background: #667eea;
    color: white;
    padding: 1rem;
    text-align: left;
    font-weight: 600;
  }

  .table td {
    padding: 1rem;
    border-bottom: 1px solid #eee;
  }

  .table tr:hover {
    background: #f9f9f9;
  }

  .alert {
    padding: 1rem;
    border-radius: 4px;
    margin-bottom: 1rem;
  }

  .alert.success {
    background: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
  }

  .alert.error {
    background: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
  }

  .alert.info {
    background: #d1ecf1;
    color: #0c5460;
    border: 1px solid #bee5eb;
  }

  @media (max-width: 768px) {
    .navbar {
      flex-direction: column;
      gap: 1rem;
    }

    .nav-buttons {
      width: 100%;
      justify-content: center;
    }

    .parts-grid {
      grid-template-columns: 1fr;
    }

    .form-row {
      grid-template-columns: 1fr;
    }

    .search-filter {
      flex-direction: column;
    }

    .table {
      font-size: 0.85rem;
    }

    .table th, .table td {
      padding: 0.5rem;
    }
  }
`;

// ==================== ОСНОВНОЙ КОМПОНЕНТ ====================
export default function App() {
  // Состояния
  const [page, setPage] = useState<'catalog' | 'login' | 'register' | 'profile' | 'admin'>('catalog');
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  // Данные каталога
  const [parts, setParts] = useState<Part[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategoryId, setFilterCategoryId] = useState<number | ''>('');
  const [filterSupplierId, setFilterSupplierId] = useState<number | ''>('');

  // Формы
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '', age: 0 });
  const [partForm, setPartForm] = useState({ name: '', article_number: '', description: '', price: 0, quantity: 0, supplier_id: 0, category_id: 0 });
  const [categoryForm, setCategoryForm] = useState({ name: '', description: '' });
  const [supplierForm, setSupplierForm] = useState({ name: '', contact_email: '', phone: '', address: '' });

  const API = 'http://localhost:3001/api';

  // ==================== ИНИЦИАЛИЗАЦИЯ ====================
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    loadCatalogData();
  }, []);

  // ==================== API ЗАПРОСЫ ====================
  const loadCatalogData = async () => {
    const errors: string[] = [];

    async function load<T>(url: string, setter: (value: T) => void, name: string) {
      try {
        const res = await fetch(url);
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          errors.push(body.message || `Ошибка загрузки ${name}`);
          return;
        }

        let result = await res.json();
        if (url.endsWith('/parts') && Array.isArray(result)) {
          result = result.map((item: any) => ({
            ...item,
            price: Number(item.price),
          }));
        }

        setter(result as T);
      } catch (error) {
        errors.push(`Ошибка загрузки ${name}`);
      }
    }

    await Promise.all([
      load(`${API}/parts`, setParts, 'деталей'),
      load(`${API}/categories`, setCategories, 'категорий'),
      load(`${API}/suppliers`, setSuppliers, 'поставщиков'),
    ]);

    if (errors.length > 0) {
      showMessage('error', errors.join('. '));
    }
  };

  const register = async () => {
    try {
      const res = await fetch(`${API}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setToken(data.access_token);
      setUser(data.user);
      showMessage('success', 'Регистрация успешна! Добро пожаловать!');
      setPage('catalog');
    } catch (err: any) {
      showMessage('error', err.message || 'Ошибка регистрации');
    }
  };

  const login = async () => {
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setToken(data.access_token);
      setUser(data.user);
      showMessage('success', 'Вход успешен!');
      setPage('catalog');
    } catch (err: any) {
      showMessage('error', err.message || 'Ошибка входа');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setPage('catalog');
    showMessage('success', 'Вы вышли из системы');
  };

  // ==================== АДМИНСКИЕ ОПЕРАЦИИ ====================
  const createPart = async () => {
    try {
      const res = await fetch(`${API}/parts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(partForm),
      });
      if (!res.ok) throw new Error('Ошибка создания');
      showMessage('success', 'Деталь создана!');
      setPartForm({ name: '', article_number: '', description: '', price: 0, quantity: 0, supplier_id: 0, category_id: 0 });
      loadCatalogData();
    } catch (err: any) {
      showMessage('error', err.message);
    }
  };

  const deletePart = async (id: number) => {
    if (!confirm('Удалить деталь?')) return;
    try {
      const res = await fetch(`${API}/parts/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Ошибка удаления');
      showMessage('success', 'Деталь удалена!');
      loadCatalogData();
    } catch (err: any) {
      showMessage('error', err.message);
    }
  };

  const createCategory = async () => {
    try {
      const res = await fetch(`${API}/categories`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(categoryForm),
      });
      if (!res.ok) throw new Error('Ошибка создания');
      showMessage('success', 'Категория создана!');
      setCategoryForm({ name: '', description: '' });
      loadCatalogData();
    } catch (err: any) {
      showMessage('error', err.message);
    }
  };

  const deleteCategory = async (id: number) => {
    if (!confirm('Удалить категорию?')) return;
    try {
      const res = await fetch(`${API}/categories/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Ошибка удаления');
      showMessage('success', 'Категория удалена!');
      loadCatalogData();
    } catch (err: any) {
      showMessage('error', err.message);
    }
  };

  const createSupplier = async () => {
    try {
      const res = await fetch(`${API}/suppliers`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(supplierForm),
      });
      if (!res.ok) throw new Error('Ошибка создания');
      showMessage('success', 'Поставщик создан!');
      setSupplierForm({ name: '', contact_email: '', phone: '', address: '' });
      loadCatalogData();
    } catch (err: any) {
      showMessage('error', err.message);
    }
  };

  const deleteSupplier = async (id: number) => {
    if (!confirm('Удалить поставщика?')) return;
    try {
      const res = await fetch(`${API}/suppliers/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Ошибка удаления');
      showMessage('success', 'Поставщик удалён!');
      loadCatalogData();
    } catch (err: any) {
      showMessage('error', err.message);
    }
  };

  // ==================== УТИЛИТЫ ====================
  const showMessage = (type: 'success' | 'error' | 'info', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 5000);
  };

  const getFilteredParts = () => {
    return parts.filter((part) => {
      const matchesSearch = part.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            part.article_number.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filterCategoryId === '' || part.category_id === Number(filterCategoryId);
      const matchesSupplier = filterSupplierId === '' || part.supplier_id === Number(filterSupplierId);
      return matchesSearch && matchesCategory && matchesSupplier;
    });
  };

  // ==================== РЕНДЕР ====================
  return (
    <div className="app">
      <style>{styles}</style>

      {/* НАВИГАЦИЯ */}
      <div className="navbar">
        <h1>📦 Каталог деталей</h1>
        <div className="nav-buttons">
          <button onClick={() => setPage('catalog')}>Каталог</button>
          {user ? (
            <>
              <button onClick={() => setPage('profile')}>Профиль ({user.name})</button>
              {user.role === 'admin' && <button onClick={() => setPage('admin')}>Админка</button>}
              <button className="logout" onClick={logout}>Выход</button>
            </>
          ) : (
            <>
              <button onClick={() => setPage('login')}>Вход</button>
              <button className="secondary" onClick={() => setPage('register')}>Регистрация</button>
            </>
          )}
        </div>
      </div>

      {/* ОСНОВНОЙ КОНТЕНТ */}
      <div className="container">
        {message && (
          <div className={`alert ${message.type}`}>
            {message.type === 'success' && '✓ '}
            {message.type === 'error' && '✗ '}
            {message.type === 'info' && 'ℹ '}
            {message.text}
          </div>
        )}

        {/* КАТАЛОГ */}
        {page === 'catalog' && (
          <div className="page">
            <h2>Каталог деталей</h2>
            <div className="search-filter">
              <div>
                <label>Поиск</label>
                <input
                  type="text"
                  placeholder="Название или артикул..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div>
                <label>Категория</label>
                <select value={filterCategoryId} onChange={(e) => setFilterCategoryId(e.target.value === '' ? '' : Number(e.target.value))}>
                  <option value="">Все</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label>Поставщик</label>
                <select value={filterSupplierId} onChange={(e) => setFilterSupplierId(e.target.value === '' ? '' : Number(e.target.value))}>
                  <option value="">Все</option>
                  {suppliers.map((sup) => (
                    <option key={sup.id} value={sup.id}>{sup.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="parts-grid">
              {getFilteredParts().map((part) => (
                <div key={part.id} className="part-card">
                  <h3>{part.name}</h3>
                  <div className="article">Артикул: {part.article_number}</div>
                  <div className="info">Категория: {part.category?.name}</div>
                  <div className="info">Поставщик: {part.supplier?.name}</div>
                  <div className="price">₽{Number(part.price).toFixed(2)}</div>
                  <div className={`quantity ${part.quantity > 0 ? 'available' : ''}`}>
                    Остаток: {part.quantity > 0 ? part.quantity : 'Нет в наличии'}
                  </div>
                  {part.description && <div className="info" style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>{part.description}</div>}
                </div>
              ))}
            </div>
            {getFilteredParts().length === 0 && <p>Детали не найдены</p>}
          </div>
        )}

        {/* ВХОД */}
        {page === 'login' && (
          <div className="page" style={{ maxWidth: '400px', margin: '2rem auto' }}>
            <h2>Вход в систему</h2>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Пароль</label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              />
            </div>
            <div className="form-actions">
              <button onClick={login}>Войти</button>
              <button className="secondary" onClick={() => setPage('register')}>Регистрация</button>
            </div>
          </div>
        )}

        {/* РЕГИСТРАЦИЯ */}
        {page === 'register' && (
          <div className="page" style={{ maxWidth: '400px', margin: '2rem auto' }}>
            <h2>Регистрация</h2>
            <div className="form-group">
              <label>Имя</label>
              <input
                type="text"
                value={registerForm.name}
                onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={registerForm.email}
                onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Пароль</label>
              <input
                type="password"
                value={registerForm.password}
                onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Возраст (опционально)</label>
              <input
                type="number"
                value={registerForm.age}
                onChange={(e) => setRegisterForm({ ...registerForm, age: Number(e.target.value) })}
              />
            </div>
            <div className="form-actions">
              <button onClick={register}>Зарегистрироваться</button>
              <button className="secondary" onClick={() => setPage('login')}>Вход</button>
            </div>
          </div>
        )}

        {/* ПРОФИЛЬ */}
        {page === 'profile' && user && (
          <div className="page" style={{ maxWidth: '600px', margin: '2rem auto' }}>
            <h2>Мой профиль</h2>
            <table className="table">
              <tbody>
                <tr>
                  <td><strong>ID</strong></td>
                  <td>{user.id}</td>
                </tr>
                <tr>
                  <td><strong>Имя</strong></td>
                  <td>{user.name}</td>
                </tr>
                <tr>
                  <td><strong>Email</strong></td>
                  <td>{user.email}</td>
                </tr>
                <tr>
                  <td><strong>Роль</strong></td>
                  <td>{user.role === 'admin' ? '👨‍💼 Администратор' : '👤 Пользователь'}</td>
                </tr>
                {user.age && (
                  <tr>
                    <td><strong>Возраст</strong></td>
                    <td>{user.age}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* АДМИНКА */}
        {page === 'admin' && user?.role === 'admin' && (
          <div className="page">
            <h2>👨‍💼 Панель администратора</h2>

            {/* ДЕТАЛИ */}
            <div style={{ marginBottom: '2rem' }}>
              <h3>Управление деталями</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Название</label>
                  <input
                    type="text"
                    value={partForm.name}
                    onChange={(e) => setPartForm({ ...partForm, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Артикул</label>
                  <input
                    type="text"
                    value={partForm.article_number}
                    onChange={(e) => setPartForm({ ...partForm, article_number: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Описание</label>
                <textarea
                  value={partForm.description}
                  onChange={(e) => setPartForm({ ...partForm, description: e.target.value })}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Цена</label>
                  <input
                    type="number"
                    step="0.01"
                    value={partForm.price}
                    onChange={(e) => setPartForm({ ...partForm, price: Number(e.target.value) })}
                  />
                </div>
                <div className="form-group">
                  <label>Количество</label>
                  <input
                    type="number"
                    value={partForm.quantity}
                    onChange={(e) => setPartForm({ ...partForm, quantity: Number(e.target.value) })}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Категория</label>
                  <select value={partForm.category_id} onChange={(e) => setPartForm({ ...partForm, category_id: Number(e.target.value) })}>
                    <option value={0}>Выбрать...</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Поставщик</label>
                  <select value={partForm.supplier_id} onChange={(e) => setPartForm({ ...partForm, supplier_id: Number(e.target.value) })}>
                    <option value={0}>Выбрать...</option>
                    {suppliers.map((sup) => (
                      <option key={sup.id} value={sup.id}>{sup.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button onClick={createPart}>➕ Создать деталь</button>

              <h4 style={{ marginTop: '2rem' }}>Все детали</h4>
              <table className="table">
                <thead>
                  <tr>
                    <th>Название</th>
                    <th>Артикул</th>
                    <th>Цена</th>
                    <th>Кол-во</th>
                    <th>Действие</th>
                  </tr>
                </thead>
                <tbody>
                  {parts.map((part) => (
                    <tr key={part.id}>
                      <td>{part.name}</td>
                      <td>{part.article_number}</td>
                      <td>₽{part.price.toFixed(2)}</td>
                      <td>{part.quantity}</td>
                      <td>
                        <button className="danger" onClick={() => deletePart(part.id)}>Удалить</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* КАТЕГОРИИ */}
            <div style={{ marginBottom: '2rem' }}>
              <h3>Управление категориями</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Название</label>
                  <input
                    type="text"
                    value={categoryForm.name}
                    onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Описание</label>
                  <input
                    type="text"
                    value={categoryForm.description}
                    onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                  />
                </div>
              </div>
              <button onClick={createCategory}>➕ Создать категорию</button>

              <h4 style={{ marginTop: '2rem' }}>Все категории</h4>
              <table className="table">
                <thead>
                  <tr>
                    <th>Название</th>
                    <th>Описание</th>
                    <th>Действие</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((cat) => (
                    <tr key={cat.id}>
                      <td>{cat.name}</td>
                      <td>{cat.description}</td>
                      <td>
                        <button className="danger" onClick={() => deleteCategory(cat.id)}>Удалить</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ПОСТАВЩИКИ */}
            <div>
              <h3>Управление поставщиками</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Название</label>
                  <input
                    type="text"
                    value={supplierForm.name}
                    onChange={(e) => setSupplierForm({ ...supplierForm, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={supplierForm.contact_email}
                    onChange={(e) => setSupplierForm({ ...supplierForm, contact_email: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Телефон</label>
                  <input
                    type="tel"
                    value={supplierForm.phone}
                    onChange={(e) => setSupplierForm({ ...supplierForm, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Адрес</label>
                  <input
                    type="text"
                    value={supplierForm.address}
                    onChange={(e) => setSupplierForm({ ...supplierForm, address: e.target.value })}
                  />
                </div>
              </div>
              <button onClick={createSupplier}>➕ Создать поставщика</button>

              <h4 style={{ marginTop: '2rem' }}>Все поставщики</h4>
              <table className="table">
                <thead>
                  <tr>
                    <th>Название</th>
                    <th>Email</th>
                    <th>Телефон</th>
                    <th>Адрес</th>
                    <th>Действие</th>
                  </tr>
                </thead>
                <tbody>
                  {suppliers.map((sup) => (
                    <tr key={sup.id}>
                      <td>{sup.name}</td>
                      <td>{sup.contact_email}</td>
                      <td>{sup.phone}</td>
                      <td>{sup.address}</td>
                      <td>
                        <button className="danger" onClick={() => deleteSupplier(sup.id)}>Удалить</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
