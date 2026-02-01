import { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../services/ApiClient';

export const useCountries = () => {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchCountries = async () => {
            setLoading(true);
            try {
                // Fetch countries from the API
                const response = await axios.get(`${API_URL}/countries/names`);

                if (response.data && response.data.success) {
                    // Map the response to the format expected by the DropdownField
                    // Using name as both label and value since no ISO code is provided in the sample response,
                    // and typically simple country fields might accept the name. 
                    // If ID is needed by backend, change value to country._id
                    const formattedCountries = response.data.data.map(country => ({
                        label: country.name,
                        value: country._id
                    }));

                    // Sort alphabetically just in case
                    formattedCountries.sort((a, b) => a.label.localeCompare(b.label));

                    setCountries(formattedCountries);
                }
            } catch (error) {
                console.error('Error fetching countries:', error);
                // Fallback or empty state could be handled here
            } finally {
                setLoading(false);
            }
        };

        fetchCountries();
    }, []);

    return { countries, loading };
};
