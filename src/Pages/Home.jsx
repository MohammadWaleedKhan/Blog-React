import { useEffect, useState } from "react";
import BlogList from "../Components/BlogList"
import useFetch from "../Components/useFetch"
import { useNavigate } from "react-router-dom";

function HomePage(){
    const navigate = useNavigate();

    useEffect(() => {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        if(!isLoggedIn){
            navigate('/LoginPage')
        }
    }, [navigate])

    const {data: blogs, isPending, error, refetch} = useFetch('http://localhost:8000/blogs');

    const deletListItem = (id) => {
        fetch('http://localhost:8000/blogs/' + id, {
            method: 'DELETE',
        }).then(() => {
            console.log("TEST")
            refetch();
        })
    }

    // const [blogs, setBlogs] = useState(null);
    // const [isPending, setIsPending] = useState(true);
    // const [error, setError] = useState(null);

    // useEffect(() =>{
    //     fetch('http://localhost:8000/blogs')
    //     .then(res => {
    //         // console.log(res);
    //         if(!res.ok){
    //             throw Error('could not fetch the data for that resource');
    //         }
    //         return res.json();
    //     })
    //     .then(data => {
    //         // console.log(data)
    //         setBlogs(data);
    //         setIsPending(false);
    //     })
    //     .catch(err => {
    //         setError(err.message);
    //         setIsPending(false);
    //     })
    // }, []);
    

    return (
        <div className="home">
            {error && <div>{error}</div>}
            {isPending && <div>Loading...</div>}
            {blogs && <BlogList blogs={blogs} title="All Blogs!" onDelete={deletListItem} />}
            {/* <BlogList blogs={blogs} title="All Blogs!" />
            <BlogList blogs={blogs.filter((blog) => blog.author === 'Kelly')} title="All Blogs!" /> */}
        </div>
    )
}

// http://localhost:8000/blogs
export default HomePage;