import axios from '../api/axios';

import { useState } from 'react';

export default function ImageUpload() {
    const [file, setFile] = useState();
    const [errorMessage, setErrorMessage] = useState('');

    const submit = async event => {
        event.preventDefault();

        const formData = new FormData();
        formData.append("image", file);

        try {
            await axios.post("/images/orders/1/return", formData, { headers: { 'Content-Type': 'multipart/form-data' } });
            setErrorMessage('');
        } catch (error) {
            console.log(error);
            const message = error.response.data.message || 'Failed to upload image';
            setErrorMessage(message);
        }
    }

    const fileSelected = event => {
        const file = event.target.files[0];
        setFile(file);
    }

    return (
        <div className="flex flex-col items-center justify-center">
            <form onSubmit={submit} style={{ width: 650 }} className="flex flex-col space-y-5 px-5 py-14">
                <input onChange={fileSelected} type="file" accept="image/*"></input>
                {errorMessage && <div style={{ color: 'red' }}>{errorMessage}</div>}
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}
