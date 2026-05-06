import { useState, useEffect } from "react";

export function useDBQuery(dbServiceFunction) {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const result = await dbServiceFunction();
      setData(result);
    };

    fetchData();
  }, [dbServiceFunction]);

  return data;
}