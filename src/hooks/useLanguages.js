import { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../services/ApiClient';

export const useLanguages = () => {
    const [languages, setLanguages] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchLanguages = async () => {
            setLoading(true);
            try {
                // Fetch languages from the API
                const response = await axios.get(`${API_URL}/languages/names`);

                console.log(response, 'responseresponse')

                if (response.data && response.data.success) {
                    // Map the response to the format expected by the MultiSelectField
                    const formattedLanguages = response.data.data.map(language => ({
                        label: language.name,
                        value: language._id
                    }));

                    // Sort alphabetically
                    formattedLanguages.sort((a, b) => a.label.localeCompare(b.label));

                    setLanguages(formattedLanguages);
                }
            } catch (error) {
                console.error('Error fetching languages:', error);
                // Handle error state gracefully or stick with empty/mock list if needed
            } finally {
                setLoading(false);
            }
        };

        fetchLanguages();
    }, []);

    const getSelectedLanguagesText = (selectedValues, allLanguages) => {
        if (!selectedValues || selectedValues.length === 0) return '';

        // Handle case where allLanguages might not be loaded yet
        if (!allLanguages || allLanguages.length === 0) return selectedValues.join(', ');

        const selectedLabels = selectedValues.map(val => {
            const found = allLanguages.find(l => l.value === val);
            return found ? found.label : val;
        });
        return selectedLabels.join(', ');
    };

    return { languages, loading, getSelectedLanguagesText };
};
