import React, { useState } from 'react'
import blogList from '../utilis/blogdata'
import { useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const SingleBlog = () => {
    const [blog, setBlog] = useState(blogList);
    const { id } = useParams();

    const result = blog.filter((b) => b.id === Number(id));

    return (
        <div>
            <PageHeader title={"Single Blog Pages"} curPage={"Blog / Blog Details"} />

            <div className='blog-section blog-single padding-tb section-bg'>
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8 col-12">
                            <article>
                                <div className="section-wrapper">
                                    <div className='row row-cols-1 justify-content-center g-4'>
                                        <div className="col">
                                            <div className="post-item style-2">
                                                <div className="post-inner">
                                                    {
                                                        result.map((item) => (
                                                            <div key={item.id}>
                                                                <div className="post-thumb">
                                                                    <img src={item.imgUrl} alt="" className='w-100' />
                                                                </div>

                                                                <div className="post-content">
                                                                    <h3>{item.title}</h3>
                                                                    <div className='meta-post'>
                                                                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquid natus dolorum voluptate doloribus mollitia odit, iste, officia, magni quia dolorem ipsa ullam. Assumenda neque ducimus fugit quia quae magnam nostrum illum labore ratione dignissimos repellat aperiam, reiciendis voluptatem iure nesciunt exercitationem cum impedit ipsa rerum quos sunt cupiditate libero. Dolorum voluptates recusandae eveniet quo quibusdam, molestiae sint omnis! Ipsum numquam ducimus explicabo necessitatibus reiciendis saepe itaque magni consectetur animi est voluptas voluptatibus maxime porro, unde ratione sapiente fugiat laborum rem. Ipsa voluptatum eius vero voluptates maxime minus harum quae repellendus.</p>
                                                                    </div>
                                                                </div>

                                                            </div>
                                                        ))
                                                    }
                                                </div>

                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </article>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default SingleBlog