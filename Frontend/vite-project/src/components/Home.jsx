import React, { useState } from 'react'
import { FaFileWord } from "react-icons/fa6";
import axios from "axios";


const Home = () => {

    const [selectedFile, setSelectedFile] = useState(null)
    const [convert, setConvert] = useState("")
    const [downloadError, setDownloadError] = useState("");

    console.log(selectedFile);

    const handleChange = (e) => {
        setSelectedFile(e.target.files[0])
    }

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!selectedFile) {
            setConvert("Please select a file");
            return;
        }
        const formData = new FormData()
        formData.append("file", selectedFile)
        try {
            const response = await axios.post("http://localhost:3000/convertFile", formData, {
                responseType: "blob",
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", selectedFile.name.replace(/\.[^/.]+$/, "") + ".pdf");
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);
            setSelectedFile(null);
            setDownloadError("");
            setConvert("File Converted Successfully.")
        } catch (error) {
            console.log(error);
            if (error.response && error.response.status == 400) {
                setDownloadError("Error occured: ", error.response.data.message);
            } else {

                setConvert("");
            }
        }
    }

    return (
        <>
            <div className='mt-30 flex flex-col justify-center items-center text-white'>
                <div className=' border-2 border-dashed px-6 py-4 border-zinc-600'>
                    <div className='flex flex-col justify-center items-center'>
                        <h3 className='text-3xl font-bold mb-4'>Convert Word to PDF Online</h3>
                        <p className='text-sm mb-5'>Easily convert Word documents to PDF online, without having to install any software.</p>
                    </div>
                    <div className='flex flex-col justify-center items-center space-y-4 '>
                        <input
                            className='hidden'
                            id='FileInput'
                            accept='.doc,.docx'
                            type="file"
                            onChange={handleChange}
                        />
                        <label htmlFor="FileInput" className='w-full flex items-center justify-center px-5 py-4 bg-gray-100 text-gray-700 rounded-lg shadow-lg cursor-pointer hover:bg-blue-600 duration-300  hover:text-white'>
                            <FaFileWord className='text-3xl' />
                            <span className='ml-3 uppercase'>{selectedFile ? selectedFile.name : "Choose file"}</span>
                        </label>
                        <button onClick={handleSubmit} disabled={!selectedFile} className='bg-blue-600 px-6 py-3 disabled:bg-gray-400 disabled:pointer-none: rounded-lg font-bold hover:bg-blue-700 duration-300'>Convert File</button>
                        {convert && (<div className='text-green-500'>{convert}</div>)}
                        {downloadError && (<div className='text-red-500'>{downloadError}</div>)}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home