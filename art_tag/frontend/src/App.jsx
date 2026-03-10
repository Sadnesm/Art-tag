import React, { useState, useEffect } from 'react';
import { fetchImages, uploadImage } from './api';

const getImageUrl = (path) => {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    
    const baseUrl = import.meta.env.VITE_API_URL.replace('/api/', '');
    return `${baseUrl}${path}`;
};

function App() {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState('');
    const [file, setFile] = useState(null);
    const [tagsInput, setTagsInput] = useState('');
    const [isUploading, setIsUploading] = useState(false);

    useEffect(() => {
        loadImages();
    }, []);

    const loadImages = async (tags = '') => {
        setLoading(true);
        try {
            const response = await fetchImages(tags);
            setImages(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        loadImages(search);
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return;

        setIsUploading(true);
        const formData = new FormData();
        formData.append('image', file);
        const tagsArray = tagsInput.split(',').map(t => t.trim());
        tagsArray.forEach(tag => formData.append('tag_names', tag));
        
        try {
            await uploadImage(formData);
            setTagsInput('');
            setFile(null);
            loadImages();
        } catch (error) {
            alert("Upload failed");
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div 
                        className="flex items-center gap-2 cursor-pointer group"
                        onClick={() => {setSearch(''); loadImages('');}}
                    >
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-200 group-hover:rotate-6 transition-transform">
                            A
                        </div>
                        <h1 className="text-xl font-bold tracking-tight">ART<span className="text-blue-600">TAG</span></h1>
                    </div>

                    <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-8">
                        <div className="relative">
                            <input 
                                className="w-full bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-blue-500 rounded-2xl px-12 py-2.5 transition-all outline-none"
                                placeholder="Search tags: cat, digital, fantasy..." 
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <svg className="absolute left-4 top-3 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </form>

                    <div className="hidden md:block text-sm font-medium text-gray-500">
                        Images: {images.length}
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 py-8">
                <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-12">
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold">Upload artwork</h2>
                        <p className="text-gray-500">Add tags separated by commas to help others find your art.</p>
                    </div>
                    
                    <form onSubmit={handleUpload} className="space-y-4 md:space-y-0 md:flex md:gap-4">
                        <div className="flex-1 relative">
                            <input 
                                type="file" 
                                id="file-upload"
                                className="hidden"
                                onChange={(e) => setFile(e.target.files[0])} 
                                required 
                            />
                            <label 
                                htmlFor="file-upload"
                                className={`flex items-center justify-center w-full h-12 px-4 border-2 border-dashed rounded-2xl cursor-pointer transition-colors ${file ? 'border-green-400 bg-green-50 text-green-700' : 'border-gray-300 hover:border-blue-400 text-gray-500'}`}
                            >
                                <span className="truncate">{file ? file.name : "Choose image..."}</span>
                            </label>
                        </div>
                        
                        <input 
                            className="flex-[2] bg-gray-50 border border-gray-200 rounded-2xl px-6 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                            placeholder="Tags: character, landscape, artist_name" 
                            value={tagsInput}
                            onChange={(e) => setTagsInput(e.target.value)}
                        />
                        
                        <button 
                            type="submit" 
                            disabled={isUploading}
                            className={`bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-2xl transition-all shadow-lg shadow-blue-100 disabled:opacity-50 flex items-center justify-center gap-2`}
                        >
                            {isUploading ? "Uploading..." : "Post Art"}
                        </button>
                    </form>
                </section>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                            <div key={n} className="h-64 bg-gray-200 rounded-3xl animate-pulse"></div>
                        ))}
                    </div>
                ) : images.length === 0 ? (
                    <div className="text-center py-32">
                        <div className="text-6xl mb-4 text-gray-200">🔍</div>
                        <h3 className="text-xl font-medium text-gray-400">No results for this search</h3>
                        <button onClick={() => {setSearch(''); loadImages('');}} className="mt-4 text-blue-600 font-semibold">View all images</button>
                    </div>
                ) : (
                    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
                        {images.map(img => (
                            <div key={img.id} className="break-inside-avoid group relative bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                <div className="relative overflow-hidden">
                                    <img 
                                        src={getImageUrl(img.image)}
                                        alt={img.title} 
                                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                                        <div className="flex flex-wrap gap-1.5">
                                            {img.tags.map(t => (
                                                <span 
                                                    key={t.id} 
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setSearch(t.name); 
                                                        loadImages(t.name);
                                                    }}
                                                    className="text-[10px] bg-white/20 backdrop-blur-md text-white px-2 py-0.5 rounded-full hover:bg-white hover:text-blue-600 cursor-pointer transition-colors"
                                                >
                                                    #{t.name}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4 md:hidden">
                                    <div className="flex flex-wrap gap-1.5">
                                        {img.tags.slice(0, 3).map(t => (
                                            <span key={t.id} className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                                                #{t.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            <footer className="mt-20 py-10 border-t border-gray-200 text-center text-gray-400 text-sm">
                &copy; 2026 ArtTag Project. Built with Django & React.
            </footer>
        </div>
    );
}

export default App;