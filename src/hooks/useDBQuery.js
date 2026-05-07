import { useState, useEffect, useCallback, useRef } from "react";

export function useDBQuery(dbServiceFunction) {
  const [data, setData] = useState([]);

  const [refreshTick, setRefreshTick] = useState(0);

  const dbServiceFunctionRef = useRef(dbServiceFunction);
  dbServiceFunctionRef.current = dbServiceFunction;

  useEffect(() => {
    const fetchData = async () => {
      const result = await dbServiceFunctionRef.current();

      setData(result);
    };

    fetchData();
  }, [refreshTick]);

  const refetch = useCallback(() => setRefreshTick((t) => t + 1), []);

  return { data, refetch };
}