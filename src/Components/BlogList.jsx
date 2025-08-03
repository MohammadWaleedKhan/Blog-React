import { Link } from "react-router-dom";

const BlogList = ({blogs, title, onDelete}) => {

    return (
        <div className="blog-list">
            <h2>{title}</h2>
            {blogs.map((blog) => (
                <div className="blog-preview" key={blog.id}>
                    <Link to={`./BlogDetailPage/${blog.id}`}>
                    <h2>{blog.title}</h2>
                    <p>written by {blog.author}</p>
                    </Link>
                    <button className="delete-button" onClick={() => onDelete(blog.id)}>DELETE</button>
                </div>
            ))
            }
        </div>
    );
}

export default BlogList;