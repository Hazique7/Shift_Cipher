'use client'; 
import React, { useState } from 'react';
import './encrypt.css';

const Encrypt = () => {
    // State to manage the input and output text
    const [plainText, setPlainText] = useState('');
    const [cipherText, setCipherText] = useState('');

    // State for the shift amount (e.g., a simple default)
    const [shiftAmount, setShiftAmount] = useState(3);

    // Encryption logic (re-using the logic from previous conversations)
    const encrypt = (text, shift) => {
        let result = '';
        for (let i = 0; i < text.length; i++) {
            let char = text[i];
            if (char >= 'A' && char <= 'Z') {
                let shiftedChar = String.fromCharCode(((char.charCodeAt(0) - 65 + shift) % 26) + 65);
              
                result += shiftedChar;
            } else if (char >= 'a' && char <= 'z') {
                let shiftedChar = String.fromCharCode(((char.charCodeAt(0) - 97 + shift) % 26) + 97);
                result += shiftedChar;
            } else {
                result += char;
            }
        }
        return result;
    };

    const handleConvert = () => {
        const encrypted = encrypt(plainText, shiftAmount);
        setCipherText(encrypted);
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(cipherText);
            alert('Output copied to clipboard!');
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    };

    const handlePaste = async () => {
        try {
            const text = await navigator.clipboard.readText();
            setPlainText(text);
        } catch (err) {
            console.error('Failed to paste text: ', err);
        }
    };

    return (
        <div className='homepage'>
            <h1>Shift Cipher</h1>
            <h6>converting normal text to cipher text using ceaser shift.</h6>
            
            {/* Plain Text Section */}
            <div className='card-container'>
                <div className='section plain-text-section'>
                    <div className='section-header'>
                        <h3>PLAIN TEXT</h3>
                        <div className='buttons-right'>
                            <button type="button" onClick={handleCopy}>COPY</button>
                            <button type="button" onClick={handlePaste}>PASTE</button>
                        </div>
                    </div>
                    <textarea 
                        className='text-box'
                        value={plainText}
                        onChange={(e) => setPlainText(e.target.value)}
                    />
                    <div className='convert-button-container'>
                        <button type="button" className='convert-button' onClick={handleConvert}>CONVERT</button>
                    </div>
                </div>

                {/* Output Section */}
                <div className='section output-section'>
                    <div className='section-header'>
                        <h3>OUTPUT</h3>
                    </div>
                    <textarea 
                        className='text-box'
                        value={cipherText}
                        readOnly // Output should not be directly editable
                    />
                    <div className='copy-button-container'>
                        <button type="button" className='copy-button' onClick={handleCopy}>COPY</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Encrypt;