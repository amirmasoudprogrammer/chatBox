
import { useEffect, useState } from "react";
import dataFetch from "@/lib/api/DataFatch";

export const useFetchChest = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const result = await dataFetch("users");
                setData(result);
            } catch (err) {
                console.error("خطا در دریافت داده‌ها:", err);
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return { data, loading, error };
};
