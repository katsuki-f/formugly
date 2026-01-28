import axios from 'axios'
const fetchAxios = axios.create({
    baseURL: "https://69297f779d311cddf34a2684.mockapi.io/",
    headers: {
        "Content-Type": "application/json"
    }
})



export const fetchForm = async (data) =>{
   const res = await fetchAxios.post('form', data);
  return res.data;
}