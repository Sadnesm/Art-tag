import React, { useState, useEffect } from 'react';
import { fetchImages, uploadImage } from './api';

function App() {
    const [loading, setLoading] = useState(false);
    const [images, setImages] = useState([]);
    const [search, setSearch] = useState('');
    const [file, setFile] = useState(null);
    const [tagsInput, setTagsInput] = useState('');

    useEffect(() => {
        loadImages();
    }, []);

    const loadImages = async (tags = '') => {
        try {
            const response = await fetchImages(tags);
            setImages(response.data);
        } catch (error) {
            console.error("Error loading images:", error);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        loadImages(search);
    };

    const handleUpload = async (e) => {
        e.preventDefault();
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
            alert("Upload failed. Check console.");
        }
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', fontFamily: 'Arial' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #eee', paddingBottom: '20px' }}>
                <h1 style={{ color: '#333' }}>ART TAG</h1>
                <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px' }}>
                    <input 
                        type="text" 
                        placeholder="Search tags (e.g. cat, digital)" 
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{ padding: '8px', width: '300px', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                    <button type="submit" style={{ padding: '8px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Search</button>
                </form>
            </header>

            <section style={{ margin: '20px 0', background: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
                <h3>Upload New Art</h3>
                <form onSubmit={handleUpload} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <input type="file" onChange={(e) => setFile(e.target.files[0])} required />
                    <input 
                        type="text" 
                        placeholder="Tags (comma separated)" 
                        value={tagsInput}
                        onChange={(e) => setTagsInput(e.target.value)}
                        style={{ padding: '8px', flex: '1', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                    <button type="submit" style={{ padding: '8px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Post Image</button>
                </form>
            </section>

            <main style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
                {images.map(img => (
                    <div key={img.id} style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                        <img src={img.image} alt="" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                        <div style={{ padding: '10px' }}>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                                {img.tags.map(t => (
                                    <span 
                                        key={t.id} 
                                        onClick={() => {setSearch(t.name); loadImages(t.name);}}
                                        style={{ fontSize: '12px', background: '#e9ecef', padding: '2px 8px', borderRadius: '10px', color: '#495057', cursor: 'pointer' }}
                                    >
                                        #{t.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </main>
        </div>
    );
}

export default App;