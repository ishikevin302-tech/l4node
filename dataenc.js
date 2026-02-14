// const fs = require('fs'); 
// const crypto = require('crypto'); // Load public and private keys
//  const publicKey = fs.readFileSync('public.pem', 'utf8'); 
//  const privateKey = fs.readFileSync('private.pem', 'utf8')// RSA Encryption 
// function encryptData(data) {  
//      return crypto.publicEncrypt(publicKey, Buffer.from(data));
//      } // RSA Decryption 
// function decryptData(encryptedData) {  
//      return crypto.privateDecrypt(privateKey, encryptedData); 
// } const encrypted = encryptData('Sensitive data');
//  console.log('Encrypted Data:', encrypted.toString('base64')); 
//  const decrypted = decryptData(encrypted);
//   console.log('Decrypted Data:', decrypted.toString()); 


const jwt = require('jsonwebtoken');
 const payload = { userId: 123, role: 'admin' };
  const secretKey = '123'; 
// Sign the JWT 
const token = jwt.sign(payload, secretKey, { expiresIn: '1h' });
 console.log('JWT Token:', token); 
 (token, secretKey, (err, decoded) => {  
      if (err) {    
           console.log('Invalid Token:', err); 
 } else {     console.log('Decoded Payload:', decoded); 
 } 
}); 
