import React, { useState, useEffect } from 'react';
import { fetchImages, uploadImage } from './api';

function App() {
    const [images, setImages] = useState([]);
    const [search, setSearch] = useState('');
    const [file, setFile] = useState(null);
    const [tagsInput, setTagsInput] = useState('');

    useEffect(() => {
        loadImages();
    }, []);

    const loadImages = async (tags = '') => {
        const response = await fetchImages(tags);
        setImages(response.data);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        loadImages(search);
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('image', file);
        tagsInput.split(',').forEach(tag => formData.append('tag_names', tag.trim()));
        
        await uploadImage(formData);
        setTagsInput('');
        setFile(null);
        loadImages();
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <h1>Art Tag Catalog</h1>
            
            <section>
                <h3>Upload New Art</h3>
                <form onSubmit={handleUpload}>
                    <input type="file" onChange={(e) => setFile(e.target.files[0])} required />
                    <input 
                        type="text" 
                        placeholder="Tags (comma separated)" 
                        value={tagsInput}
                        onChange={(e) => setTagsInput(e.target.value)}
                    />
                    <button type="submit">Upload</button>
                </form>
            </section>

            <hr />

            <section>
                <form onSubmit={handleSearch}>
                    <input 
                        type="text" 
                        placeholder="Search by tags..." 
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <button type="submit">Search</button>
                </form>
            </section>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px', marginTop: '20px' }}>
                {images.map(img => (
                    <div key={img.id} style={{ border: '1px solid #ccc', padding: '10px' }}>
                        <img src={img.image} alt="" style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
                        <div>
                            {img.tags.map(t => <span key={t.id} style={{ fontSize: '12px', marginRight: '5px', color: '#555' }}>#{t.name}</span>)}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;