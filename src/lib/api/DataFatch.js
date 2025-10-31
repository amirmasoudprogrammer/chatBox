import baseUrlApi from "@/constants/BaseUrl";

const dataFetch = async (path) => {
    try {
        const response = await fetch(`${baseUrlApi}${path}`);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);
        return data;
    } catch (error) {
        console.error("Fetch error:", error.message);
        return null;
    }
};

export default dataFetch;
