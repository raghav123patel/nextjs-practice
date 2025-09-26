import axios from "axios";
export default async function generateStaticParams() {
    const res = await axios.get("https://dummyjson.com/products");
    console.log(res.data);
    return res.data;  
   
      
    
}         