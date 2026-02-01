import { useState, useEffect } from 'react';
import { API_URL } from '../../services/ApiClient';

const baseUrl = API_URL;

export const useDropdownData = (selectedEmirate) => {
    const [developers, setDevelopers] = useState([]);
    const [emirates, setEmirates] = useState([]);
    const [cities, setCities] = useState([]);

    // Loading states
    const [loadingDevelopers, setLoadingDevelopers] = useState(false);
    const [loadingCities, setLoadingCities] = useState(false);
    const [loadingEmirates, setLoadingEmirates] = useState(false);
    const [loadingCategories, setLoadingCategories] = useState(false); // Placeholder if fetched from API later

    // Static data (could also be fetched)
    const category = [
        { label: "Off-Plan projects", value: "off-plan-projects" },
        { label: "Off-Plan Resale", value: "off-plan-resale" },
        { label: "Secondary ", value: "off-plan-secondary" },
        { label: "Land ", value: "off-plan-land" },
    ];

    const types = [
        { label: "Residential", value: "residential" },
        { label: "Commercial", value: "commercial" },
    ];

    const statusFilters = [
        { label: "All", value: "all" },
        { label: 'Pending', value: 'pending' },
        { label: 'Closed', value: 'closed' },
        { label: "Interested", value: "interested" },
        { label: "Not Interested", value: "not-interested" },
        { label: "Qualified", value: "qualified" },
        { label: "Agent", value: "agent" },
        { label: "Agent To Agent", value: "agent-to-agent" },
        { label: "Incorrect Details", value: "incorrect-details" },
        { label: "EOI Submitted", value: "eoi-submitted" },
        { label: "SPA Stage", value: "spa-stage" },
    ];

    useEffect(() => {
        fetchEmirates();
        fetchDevelopers();
        fetchCities(); // Initial fetch (all cities)
    }, []);

    // Re-fetch cities when selectedEmirate changes
    useEffect(() => {
        if (selectedEmirate) {
            fetchCities(selectedEmirate);
        } else {
            fetchCities(); // Reset/Fetch all if cleared (optional logic)
        }
    }, [selectedEmirate]);


    const fetchDevelopers = async () => {
        try {
            setLoadingDevelopers(true);
            const res = await fetch(`${baseUrl}/developers/names`);
            const data = await res.json();
            if (data.success) {
                const formatted = data.data.map((item) => ({
                    label: item.name,
                    value: item._id,
                }));
                setDevelopers([{ label: 'All Developers', value: '' }, ...formatted]);
            }
        } catch (error) {
            console.error('Error fetching developers:', error);
        } finally {
            setLoadingDevelopers(false);
        }
    };

    const fetchEmirates = async () => {
        try {
            setLoadingEmirates(true);
            const res = await fetch(`${baseUrl}/emirate/names`);
            const data = await res.json();
            if (data.success) {
                const formatted = data.data.map((item) => ({
                    label: item.name,
                    value: item._id,
                }));
                setEmirates([{ label: 'All Emirates', value: '' }, ...formatted]);
            }
        } catch (error) {
            console.error('Error fetching emirates:', error);
        } finally {
            setLoadingEmirates(false);
        }
    };

    const fetchCities = async (emirateId = '') => {
        try {
            setLoadingCities(true);
            const url = `${baseUrl}/city/names${emirateId ? `?emirate=${emirateId}` : ''}`;
            const res = await fetch(url);
            const data = await res.json();
            if (data.success) {
                const formatted = data.data.map((item) => ({
                    label: item.name,
                    value: item._id,
                }));
                setCities([{ label: 'All Cities', value: '' }, ...formatted]);
            }
        } catch (error) {
            console.error('Error fetching Cities:', error);
        } finally {
            setLoadingCities(false);
        }
    };

    return {
        developers,
        emirates,
        cities,
        category,
        types,
        statusFilters,
        loadingDevelopers,
        loadingEmirates,
        loadingCities,
        loadingCategories
    };
};
