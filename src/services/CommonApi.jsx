import axios from "axios";

const commomApi = async (method, url, reqBody) => {
  let confiqObj = {
    method: method,
    url: url,
    data: reqBody,
  };
  
  return await axios(confiqObj).then((res)=>{
    return res
  }).catch((err)=>{
    return err
  })

};
      
export default commomApi  