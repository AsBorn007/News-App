import { createContext, useContext, useState } from "react";
import Api from '../../src/Config/Axios.js'
const MyNewsContext = createContext();

const MyNewsProvider = ({ children }) => {
  const [news, setNews] = useState([]);
  const [loader , setLoader] = useState(false)

const fetchNewsData = async (url = "search?keywords=india") => {
  setLoader(true);

  try {
    const response = await Api.get(`/${url}`);

    setNews(response.data.news || []);

    return response.data;
  } catch (error) {
    console.log("API Error:", error.response?.data || error.message);
    setNews([]);
    return null;
  } finally {
    setLoader(false);
  }
};

  const Value = {
    news,
    setNews,
    fetchNewsData,
    loader,
  };

  return (
    <MyNewsContext.Provider value={Value}>{
        children}
    </MyNewsContext.Provider>
  );
};

const UseMyNewsContext = () => {
  return useContext(MyNewsContext);
};

export { UseMyNewsContext, MyNewsProvider };
