import axios from "axios";
import { useState } from "react";

const AddBook = () => {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");


    const handleSubmit = async (e) => {
        e.preventDefault();



        const formData = new FormData();

        formData.append("title", title);
        formData.append("author", author);
        formData.append("price", price);
        formData.append("image", image);
        formData.append("description", description);


        try {
            const res = await axios.post(
                "http://localhost:5000/api/books/add",
                formData
            )

            console.log(res.data)
        } catch (error) {
            console.log("Status:", error.response?.status);
            console.log("Backend Error:", error.response?.data);
        }



    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-gray-100 p-4 rounded-md">
                <h1 className="font-bold text-2xl text-blue-500 text-center">Add New Book</h1>
                <form
                    onSubmit={handleSubmit}
                    className="p-5 space-y-4 w-full"
                >
                    <div>
                        <label htmlFor="title">Title</label>
                        <input
                            id="title"
                            type="text"
                            placeholder="Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="input input-bordered w-full"
                        />
                    </div>

                    <div>
                        <label htmlFor="author">Author</label>
                        <input
                            id="author"
                            type="text"
                            placeholder="Author"
                            value={author}
                            onChange={(e) => setAuthor(e.target.value)}
                            className="input input-bordered w-full"
                        />
                    </div>

                    <div>
                        <label htmlFor="price">Price</label>
                        <input
                            id="price"
                            type="number"
                            placeholder="Price"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            className="input input-bordered w-full"
                        />
                    </div>


                    <div>
                        <label htmlFor="image">Image</label>
                        <input
                            id="image"
                            type="file"
                            placeholder="Image"
                            aspect="/image*"
                            onChange={(e) => setImage(e.target.files[0])}
                            className="input input-bordered w-full"
                        />
                    </div>

                    <div>
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            placeholder="Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="textarea textarea-bordered w-full"
                        />
                    </div>





                    <button type="submit" className="btn btn-primary w-full">
                        Add Book
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddBook;