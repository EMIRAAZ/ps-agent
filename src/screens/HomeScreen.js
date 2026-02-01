import React, { useState } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  StatusBar,
  StyleSheet,
  Linking,
  Alert
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { logout } from '../redux/slices/AuthSlice';

// Components
import LeadCard from '../components/LeadCard';
import AddNoteModal from '../components/popups/AddNoteModal';
import ConfirmModal from '../components/popups/ConfirmModal';
import InvalidInput from '../components/popups/InvalidInput';

// Custom Home Components
import HomeHeader from './Home/components/HomeHeader';
import HomeStats from './Home/components/HomeStats';
import HomeFilters from './Home/components/HomeFilters';
import StatusFilterScroller from './Home/components/StatusFilterScroller';

// Hooks
import { useDropdownData } from '../hooks/home/useDropdownData';
import { useHomeLeads } from '../hooks/home/useHomeLeads';

import { fonts } from '../../styles/fonts';

const HomeScreen = () => {
  const dispatch = useDispatch();

  // Profile Data
  const { name, allLeadsCount, newLeadsCount } = useSelector((state) => state.profile);
  const stats = { totalLeads: allLeadsCount || 0, newLeads: newLeadsCount || 0 };

  // Filter States
  const [selectedEmirate, setSelectedEmirate] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [selectedDeveloper, setSelectedDeveloper] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Custom Hooks
  const {
    emirates, cities, developers, category, types, statusFilters,
    loadingEmirates, loadingCities, loadingDevelopers, loadingCategories
  } = useDropdownData(selectedEmirate);

  const {
    filteredLeads,
    isLoading,
    isLoadingMore,
    isSearching,
    searchQuery,
    setSearchQuery,
    loadMoreData,
    loadInitialData,
    handleStatusChange,
    handleSaveNote
  } = useHomeLeads({
    selectedEmirate,
    selectedCity,
    selectedCategory,
    selectedType,
    selectedDeveloper,
    selectedStatus
  });

  // Modal States
  const [isAddNoteModalVisible, setIsAddNoteModalVisible] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [noteSuccess, setNoteSuccess] = useState(false);
  const [isLogoutModalVisible, setIsLogoutModalVisible] = useState(false);
  const [CallModalVisible, setCallModalVisible] = useState(false);
  const [statusSuccess, setStatusSuccess] = useState(false);

  // --- Handlers ---

  /* Logout */
  const handleLogoutPress = () => setIsLogoutModalVisible(true);
  const handleConfirmLogout = () => {
    setIsLogoutModalVisible(false);
    dispatch(logout());
  };

  /* Call */
  const handleCall = (lead) => {
    setSelectedLead(lead);
    setCallModalVisible(true);
  };
  const handleConfirmCall = () => {
    setCallModalVisible(false);
    if (selectedLead?.number) {
      Linking.openURL(`tel:${selectedLead.number.replace(/\s+/g, '')}`);
    }
  };

  /* Note */
  const handleAddNotePress = (lead) => {
    setSelectedLead(lead);
    setIsAddNoteModalVisible(true);
  };
  const onSaveNote = async (lead, note) => {
    const result = await handleSaveNote(lead.id, note);
    if (result.success) {
      setNoteSuccess(true);
      setIsAddNoteModalVisible(false);
      setSelectedLead(null);
    } else {
      Alert.alert("Error", result.error || "Failed to save note");
    }
  };

  /* Status */
  const onStatusChange = async (leadId, newStatus) => {
    const result = await handleStatusChange(leadId, newStatus);
    if (result.success) {
      setStatusSuccess(true);
    } else {
      Alert.alert("Error", result.error || "Failed to update status");
    }
  };

  /* Render Item */
  const renderLeadCard = ({ item }) => (
    <LeadCard
      lead={item}
      onCall={handleCall}
      onAddNote={handleAddNotePress}
      onStatusChange={onStatusChange}
    />
  );

  const renderFooter = () => {
    if (!isLoadingMore) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color="#000" />
        <Text style={styles.loadingText}>Loading more leads...</Text>
      </View>
    );
  };

  const renderEmptyComponent = () => {
    if (isLoading) return null;
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          {searchQuery ? 'No leads found for your search' : 'No leads available'}
        </Text>
        <Text style={styles.emptySubtext}>
          {searchQuery ? 'Try adjusting your search terms' : 'New leads will appear here'}
        </Text>
      </View>
    );
  };

  console.log(selectedCategory, 'selectedCategoryselectedCategory')

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />

        <View>
          <HomeHeader
            name={name}
            onLogout={handleLogoutPress}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            isSearching={isSearching}
          />

          <HomeStats stats={stats} />

          <HomeFilters
            emirates={emirates}
            cities={cities}
            developers={developers}
            category={category}
            types={types}
            selectedEmirate={selectedEmirate}
            selectedCity={selectedCity}
            selectedCategory={selectedCategory}
            selectedType={selectedType}
            selectedDeveloper={selectedDeveloper}
            loadingEmirates={loadingEmirates}
            loadingCities={loadingCities}
            loadingDevelopers={loadingDevelopers}
            loadingCategories={loadingCategories}
            setSelectedEmirate={setSelectedEmirate}
            setSelectedCity={setSelectedCity}
            setSelectedCategory={setSelectedCategory}
            setSelectedType={setSelectedType}
            setSelectedDeveloper={setSelectedDeveloper}
          />

          <StatusFilterScroller
            statusFilters={statusFilters}
            selectedStatus={selectedStatus}
            setSelectedStatus={setSelectedStatus}
          />
        </View>

        <FlatList
          data={filteredLeads}
          renderItem={renderLeadCard}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          onEndReached={loadMoreData}
          onEndReachedThreshold={0.1}
          ListFooterComponent={renderFooter}
          ListEmptyComponent={renderEmptyComponent}
          style={styles.flatList}
          refreshing={isLoading}
          onRefresh={loadInitialData}
        />

        {/* Modals */}
        <AddNoteModal
          visible={isAddNoteModalVisible}
          onClose={() => { setIsAddNoteModalVisible(false); setSelectedLead(null); }}
          lead={selectedLead}
          onSave={onSaveNote}
        />

        <InvalidInput
          visible={noteSuccess}
          onClose={() => setNoteSuccess(false)}
          heading={"Success"}
          subheading={"Note saved successfully!"}
        />

        <InvalidInput
          visible={statusSuccess}
          onClose={() => setStatusSuccess(false)}
          heading={"Success"}
          subheading={"Status updated successfully!"}
        />

        <ConfirmModal
          visible={isLogoutModalVisible}
          onClose={() => setIsLogoutModalVisible(false)}
          onYes={handleConfirmLogout}
          heading="Logout"
          subheading="Are you sure you want to logout?"
        />

        <ConfirmModal
          visible={CallModalVisible}
          onClose={() => setCallModalVisible(false)}
          onYes={handleConfirmCall}
          heading="Call"
          subheading={selectedLead ? `Are you sure you want to call ${selectedLead.name} on ${selectedLead.number}?` : ''}
        />

      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 12,
  },
  flatList: {
    flex: 1,
    marginBottom: 10,
  },
  footerLoader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
  },
  loadingText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#666',
    fontFamily: fonts.PoppinsRegular,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: fonts.PoppinsMedium,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    fontFamily: fonts.PoppinsRegular,
    color: '#999',
    textAlign: 'center',
  },
});

export default HomeScreen;