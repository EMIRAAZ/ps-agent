import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { API_URL } from '../services/ApiClient';

/**
 * Custom hook to fetch countries from API
 * @returns {Object} - countries data, loading state, and error
 */
export const useCountries = () => {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCountries = async () => {
            try {
                setLoading(true);
                const response = await fetch(`${API_URL}/countries/names`);
                const result = await response.json();

                if (result.success) {
                    const formattedCountries = result.data.map(country => ({
                        label: country.name,
                        value: country.name, // Use country name as value (string)
                    }));
                    setCountries(formattedCountries);
                } else {
                    setError('Failed to load countries');
                    Alert.alert('Error', 'Failed to load countries');
                }
            } catch (err) {
                console.error('Error fetching countries:', err);
                setError(err.message);
                Alert.alert('Error', 'Failed to load countries');
            } finally {
                setLoading(false);
            }
        };

        fetchCountries();
    }, []);

    return { countries, loading, error };
};

/**
 * Custom hook to fetch languages from API
 * @returns {Object} - languages data, loading state, and error
 */
export const useLanguages = () => {
    const [languages, setLanguages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchLanguages = async () => {
            try {
                setLoading(true);
                const response = await fetch(`${API_URL}/languages/names`);
                const result = await response.json();

                if (result.success) {
                    const formattedLanguages = result.data.map(language => ({
                        label: language.name,
                        value: language._id,
                    }));
                    setLanguages(formattedLanguages);
                } else {
                    setError('Failed to load languages');
                    Alert.alert('Error', 'Failed to load languages');
                }
            } catch (err) {
                console.error('Error fetching languages:', err);
                setError(err.message);
                Alert.alert('Error', 'Failed to load languages');
            } finally {
                setLoading(false);
            }
        };

        fetchLanguages();
    }, []);

    return { languages, loading, error };
};
