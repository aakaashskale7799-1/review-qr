const API = 'https://script.google.com/macros/s/AKfycbxxLKIyS7nSXtnebJaQHCRivCzPNANMedUcJv2hdstee6e-MNVntDl-4a8ibTE8oS2a-Q/exec';
const api = q => fetch(API, {method:'POST', body:JSON.stringify(q), keepalive:true}).then(r => r.json());
const $ = id => document.getElementById(id);
