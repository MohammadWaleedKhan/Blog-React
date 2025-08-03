import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const CreateBlog = () => {

    const navigate = useNavigate();

    useEffect(() => {
        
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        if (!isLoggedIn) {
            navigate('/LoginPage')
        }
    }, [navigate])

    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [author, setAuthor] = useState('Mario');
    const [isPending, setIsPending] = useState(false);

    const handleSubmitForm = (e) => {
        e.preventDefault();
        const blog = {title, body, author};
        setIsPending(true)
        
        fetch('http://localhost:8000/blogs', {
            method: 'POST',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(blog)
        }).then(() => {
            setIsPending(false);
            navigate('/');
        })
    }

    return (
        <div className="create">
            <h2>Add a New Blog</h2>
            <form onSubmit={handleSubmitForm}>
                <label>Blog Title</label>
                <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} />

                <label>Description</label>
                <textarea required value={body} onChange={(e) => setBody(e.target.value)}></textarea>

                <label>Author</label>
                <select value={author} onChange={(e) => setAuthor(e.target.value)}>
                    <option value="Mario">Mario</option>
                    <option value="yoyo">yoyo</option>
                </select>

                {!isPending && <button>Add Blog</button>}
                {isPending && <button>Adding Blog...</button>}
            
            </form>


        </div>
    )
}

export default CreateBlog;