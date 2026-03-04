import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { createBook, updateBook, getOneBook } from "../services/bookService";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/bookForm.scss";

const BookForm = () => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const [err, setError] = useState('');

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (!id) return;

        async function loadBook() {
            try {
                const book = await getOneBook(id);

                reset({
                    title: book.title,
                    pageCount: book.pageCount,
                    publishedDate: book.publishedDate,
                    isbn: book.isbn,
                    authorId: book.authorId,
                    publisherId: book.publisherId
                });
            } catch (error) {
                setError("Error while loading book.");
            }
        }

        loadBook();
    }, [id, reset]);

    async function submitForm(data) {
        try {
            if (id) {
                await updateBook(id, data);
            } else {
                await createBook(data);
            }

            navigate('/books');
        } catch (error) {
            setError("Error while saving book.");
        }
    }

    return (
        <div>
            {err && <p style={{ color: 'red' }}>{err}</p>}

            <form onSubmit={handleSubmit(submitForm)} className="forma">

                <label>
                    Title:
                    <input 
                        type="text"
                        {...register('title', { required: "Title is required." })}
                    />
                    {errors.title && <span>{errors.title.message}</span>}
                </label>
                <br />

                <label>
                    Page Count:
                    <input
                        type="number"
                        {...register('pageCount', {
                            required: "Page Count is required.",
                            valueAsNumber: true,
                            min: { value: 10, message: "Min 10 pages." },
                            max: { value: 2000, message: "Max 2000 pages." }
                        })}
                    />
                    {errors.pageCount && <span>{errors.pageCount.message}</span>}
                </label>
                <br />

                <label>
                    Published Date:
                    <input
                        type="date"
                        {...register('publishedDate', { required: "Date is required." })}
                    />
                    {errors.publishedDate && <span>{errors.publishedDate.message}</span>}
                </label>
                <br />

                <label>
                    ISBN:
                    <input
                        type="text"
                        {...register('isbn', { required: "ISBN is required." })}
                    />
                    {errors.isbn && <span>{errors.isbn.message}</span>}
                </label>
                <br />

                <label>
                    Author Id:
                    <input
                        type="number"
                        {...register('authorId', { required: "AuthorId is required.", valueAsNumber: true })}
                    />
                    {errors.authorId && <span>{errors.authorId.message}</span>}
                </label>
                <br />

                <label>
                    Publisher Id:
                    <input
                        type="number"
                        {...register('publisherId', { required: "PublisherId is required.", valueAsNumber: true })}
                    />
                    {errors.publisherId && <span>{errors.publisherId.message}</span>}
                </label>
                <br />

                <button type="submit">
                    {id ? "Edit Book" : "Add Book"}
                </button>

            </form>
        </div>
    );
};

export default BookForm;