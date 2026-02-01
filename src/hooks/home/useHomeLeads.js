import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Alert } from 'react-native';
import { getEnquiries, searchEnquiries, updateEnquiryNote, updateEnquiryStatus } from '../../services/EnquiryService';
import { fetchUnreadNotificationCount } from '../../redux/slices/NotificationSlice';
import { fetchProfileData } from '../../redux/slices/ProfileSlice';

export const statusOptions = [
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

export const useHomeLeads = (filters) => {
    const dispatch = useDispatch();
    const [leads, setLeads] = useState([]);
    const [filteredLeads, setFilteredLeads] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [isSearching, setIsSearching] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);

    const {
        selectedProjectType,
        selectedEmirate,
        selectedType,
        selectedDeveloper,
        selectedCity,
        selectedCategory,
        selectedLeadStatus,
        selectedStatus
    } = filters;

    // Transform backend data to match LeadCard format
    const transformEnquiryToLead = useCallback((enquiry) => {
        const formatDate = (dateString) => {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: 'numeric',
                minute: '2-digit',
                hour12: true
            });
        };

        return {
            id: enquiry._id,
            date: formatDate(enquiry.createdAt),
            status: statusOptions.find(option => option.value === enquiry.status)?.label || enquiry.status,
            statusValue: enquiry.status,
            name: enquiry.name,
            number: enquiry.number.startsWith('+') ? enquiry.number : `+${enquiry.number}`,
            project: enquiry.projectDetails?.projectTitle || 'N/A',
            developer: enquiry.developerDetails?.name || 'N/A',
            notes: enquiry.notes || '',
            attempts: enquiry.attempts || 0,
            isLocked: enquiry.isLocked || false,
            agentName: enquiry.agencyDetails?.name || 'N/A'
        };
    }, []);

    const loadInitialData = useCallback(async () => {
        setIsLoading(true);
        try {
            const queryFilters = {};
            if (selectedProjectType) queryFilters.projectStatus = selectedProjectType;
            if (selectedEmirate) queryFilters.emirateId = selectedEmirate;
            if (selectedType) queryFilters.type = selectedType;
            if (selectedDeveloper) queryFilters.developers = selectedDeveloper;
            if (selectedCity) queryFilters.cityId = selectedCity;
            if (selectedCategory) queryFilters.category = selectedCategory;

            // Prioritize specific lead status if passed, else use general status filter
            if (selectedLeadStatus) {
                queryFilters.status = selectedLeadStatus;
            } else if (selectedStatus && selectedStatus !== "all") {
                queryFilters.status = selectedStatus;
            }

            const result = await getEnquiries(1, 20, queryFilters);

            if (result.success) {
                const transformedLeads = result.data.map(transformEnquiryToLead);
                setLeads(transformedLeads);
                console.log(transformedLeads, 'transformedLeads')
                setFilteredLeads(transformedLeads);
                setCurrentPage(result.pagination.currentPage);
                setTotalPages(result.pagination.totalPages);
                setTotalRecords(result.pagination.totalRecords);

                // Refresh counts
                dispatch(fetchUnreadNotificationCount());
                dispatch(fetchProfileData());
            } else {
                Alert.alert('Error', result.error);
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to load leads', error.message);
            console.error('Load initial data error:', error);
        } finally {
            setIsLoading(false);
        }
    }, [
        selectedProjectType,
        selectedEmirate,
        selectedType,
        selectedDeveloper,
        selectedCity,
        selectedCategory,
        selectedLeadStatus,
        selectedStatus,
        dispatch,
        transformEnquiryToLead
    ]);

    const loadMoreData = async () => {
        if (isLoadingMore || currentPage >= totalPages) return;

        setIsLoadingMore(true);
        try {
            const nextPage = currentPage + 1;
            const queryFilters = {};
            if (selectedProjectType) queryFilters.projectStatus = selectedProjectType;
            if (selectedEmirate) queryFilters.emirateId = selectedEmirate;
            if (selectedType) queryFilters.type = selectedType;
            if (selectedDeveloper) queryFilters.developers = selectedDeveloper;
            if (selectedCity) queryFilters.cityId = selectedCity;
            if (selectedCategory) queryFilters.category = selectedCategory;
            if (selectedLeadStatus) {
                queryFilters.status = selectedLeadStatus;
            } else if (selectedStatus && selectedStatus !== "all") {
                queryFilters.status = selectedStatus;
            }

            const result = await getEnquiries(nextPage, 20, queryFilters);

            if (result.success) {
                const transformedLeads = result.data.map(transformEnquiryToLead);
                setLeads(prevLeads => [...prevLeads, ...transformedLeads]);
                setFilteredLeads(prevLeads => [...prevLeads, ...transformedLeads]); // Keep filtered synced if no active search
                setCurrentPage(result.pagination.currentPage);
            } else {
                Alert.alert('Error', result.error);
            }
        } catch (error) {
            console.error('Load more data error:', error);
        } finally {
            setIsLoadingMore(false);
        }
    };

    const handleSearch = async () => {
        if (!searchQuery.trim()) {
            setFilteredLeads(leads); // Reset to loaded leads
            return;
        }

        setIsSearching(true);
        try {
            const result = await searchEnquiries(searchQuery, 1, 20);

            if (result.success) {
                const transformedLeads = result.data.map(transformEnquiryToLead);
                setFilteredLeads(transformedLeads);
            } else {
                Alert.alert('Error', result.error);
            }
        } catch (error) {
            Alert.alert('Error', 'Search failed');
            console.error('Search error:', error);
        } finally {
            setIsSearching(false);
        }
    };

    // Watch for search query changes (debounce handled in component effect usually, or here)
    useEffect(() => {
        if (searchQuery.trim()) {
            const timer = setTimeout(handleSearch, 500);
            return () => clearTimeout(timer);
        } else {
            setFilteredLeads(leads);
        }
    }, [searchQuery, leads]);

    // Initial load and filter changes
    useEffect(() => {
        loadInitialData();
    }, [loadInitialData]);

    // Status Update Handler
    const handleStatusChange = async (leadId, newStatus) => {
        try {
            const result = await updateEnquiryStatus(leadId, newStatus);
            if (result.success) {
                const statusOption = statusOptions.find(option => option.value === newStatus);
                const displayStatus = statusOption ? statusOption.label : newStatus;

                // Update local state
                const updateList = (list) => list.map(lead =>
                    lead.id === leadId ? { ...lead, status: displayStatus } : lead
                );

                setLeads(prev => updateList(prev));
                setFilteredLeads(prev => updateList(prev));

                return { success: true };
            } else {
                return { success: false, error: result.error };
            }
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    // Note Save Handler
    const handleSaveNote = async (leadId, note) => {
        try {
            const result = await updateEnquiryNote(leadId, note);
            if (result.success) {
                loadInitialData(); // Refresh to show note? Or update locally
                return { success: true };
            }
            return { success: false, error: result.error };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    return {
        leads,
        filteredLeads, // Use this for display
        isLoading,
        isLoadingMore,
        isSearching,
        searchQuery,
        setSearchQuery,
        loadMoreData,
        loadInitialData,
        handleStatusChange,
        handleSaveNote
    };
};
