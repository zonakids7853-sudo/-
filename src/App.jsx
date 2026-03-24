import React, { useState } from 'react';
import { initialPencils } from './data';
import { Search, Plus, ExternalLink, Pencil, Trash2, X } from 'lucide-react';

const PencilCard = ({ pencil, onEdit, onDelete }) => {
  const handleGoogleSearch = () => {
    const query = pencil.googleSearchQuery || `${pencil.name} 書き味 似ている シャーペン`;
    window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-all">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{pencil.name}</h2>
          <p className="text-sm font-medium text-blue-600">{pencil.brand}</p>
        </div>
        <div className="flex space-x-1">
          <button
            onClick={() => onEdit(pencil)}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            aria-label="編集"
          >
            <Pencil size={18} />
          </button>
          <button
            onClick={() => onDelete(pencil.id)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            aria-label="削除"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4">
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded uppercase tracking-wider">重心</span>
          <span className="text-gray-700">{pencil.centerOfGravity}</span>
        </div>
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">書き味の特徴</p>
          <p className="text-gray-700 leading-relaxed">{pencil.writingFeel}</p>
        </div>
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">似ているペン</p>
          <p className="text-gray-700">{pencil.similarTo}</p>
        </div>
      </div>

      <button
        onClick={handleGoogleSearch}
        className="mt-6 w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-4 rounded-xl transition-all active:scale-[0.98]"
      >
        <ExternalLink size={18} />
        似ている書き味をGoogleで調べる
      </button>
    </div>
  );
};

const Modal = ({ isOpen, onClose, children, title }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

function App() {
  const [pencils, setPencils] = useState(initialPencils);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPencil, setEditingPencil] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    centerOfGravity: '',
    writingFeel: '',
    similarTo: ''
  });

  const filteredPencils = pencils.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.writingFeel.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenAddModal = () => {
    setEditingPencil(null);
    setFormData({ name: '', brand: '', centerOfGravity: '', writingFeel: '', similarTo: '' });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (pencil) => {
    setEditingPencil(pencil);
    setFormData(pencil);
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingPencil) {
      setPencils(pencils.map(p => p.id === editingPencil.id ? { ...formData, id: p.id } : p));
    } else {
      setPencils([{ ...formData, id: Date.now() }, ...pencils]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('本当に削除しますか？')) {
      setPencils(pencils.filter(p => p.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-900 selection:bg-blue-100">
      <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6">
        <header className="mb-12 text-center">
          <div className="inline-block p-3 bg-blue-600 rounded-2xl mb-4 shadow-lg shadow-blue-200">
            <Pencil className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">
            シャーペン図鑑
          </h1>
          <p className="text-gray-500 font-medium">お気に入りのシャーペンの情報をまとめよう</p>
        </header>

        <div className="sticky top-4 z-40 mb-8 flex gap-3">
          <div className="relative flex-1 group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-2xl leading-5 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all shadow-sm"
              placeholder="シャーペンを検索..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button
            onClick={handleOpenAddModal}
            className="inline-flex items-center px-6 py-3 border border-transparent text-sm font-bold rounded-2xl shadow-lg shadow-blue-200 text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/20 transition-all active:scale-95"
          >
            <Plus className="h-5 w-5 mr-1" />
            追加
          </button>
        </div>

        <div className="grid gap-6">
          {filteredPencils.length > 0 ? (
            filteredPencils.map(pencil => (
              <PencilCard
                key={pencil.id}
                pencil={pencil}
                onEdit={handleOpenEditModal}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
              <Search className="w-12 h-12 text-gray-200 mx-auto mb-4" />
              <p className="text-gray-400 font-medium">該当するシャーペンが見つかりません</p>
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingPencil ? "情報を編集" : "新しいシャーペンを追加"}
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="name" className="text-sm font-bold text-gray-700 ml-1">名前</label>
            <input
              id="name"
              required
              className="block w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              placeholder="例: クルトガ ダイブ"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="brand" className="text-sm font-bold text-gray-700 ml-1">ブランド</label>
            <input
              id="brand"
              className="block w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              value={formData.brand}
              onChange={e => setFormData({ ...formData, brand: e.target.value })}
              placeholder="例: 三菱鉛筆"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="cog" className="text-sm font-bold text-gray-700 ml-1">重心の位置</label>
            <input
              id="cog"
              className="block w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              value={formData.centerOfGravity}
              onChange={e => setFormData({ ...formData, centerOfGravity: e.target.value })}
              placeholder="例: 低重心, 中心"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="feel" className="text-sm font-bold text-gray-700 ml-1">書き味の特徴</label>
            <textarea
              id="feel"
              className="block w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all resize-none"
              rows={3}
              value={formData.writingFeel}
              onChange={e => setFormData({ ...formData, writingFeel: e.target.value })}
              placeholder="どのような書き味ですか？"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="similar" className="text-sm font-bold text-gray-700 ml-1">似ているペン</label>
            <input
              id="similar"
              className="block w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              value={formData.similarTo}
              onChange={e => setFormData({ ...formData, similarTo: e.target.value })}
              placeholder="似ているペンを挙げてください"
            />
          </div>
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-100 transition-all active:scale-[0.98]"
            >
              保存する
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default App;
