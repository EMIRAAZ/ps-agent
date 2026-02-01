import React from 'react';
import { View, Text, TextInput, ActivityIndicator, TouchableOpacity, StyleSheet } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import SearchIcon from '../../../assets/svg/svgicons/Home/SearchIcon';
import LogoutIcon from '../../../assets/svg/svgicons/Home/LogoutIcon';
import { fonts } from '../../../../styles/fonts';

const HomeHeader = ({
    name,
    onLogout,
    searchQuery,
    setSearchQuery,
    isSearching
}) => {
    return (
        <>
            <View style={styles.header}>
                <Text style={styles.greeting}>Hi, {name || 'User'}</Text>
                <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
                    <Text style={styles.logoutText}>Logout</Text>
                    <LogoutIcon />
                </TouchableOpacity>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <SearchIcon style={styles.searchIcon} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search..."
                    placeholderTextColor="#999"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
                {isSearching && (
                    <ActivityIndicator size="large" color="#000" style={styles.searchLoader} />
                )}
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
    },
    greeting: {
        fontSize: 20,
        fontFamily: fonts.PoppinsSemiBold,
        color: '#000',
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    logoutText: {
        fontSize: 16,
        color: '#000',
        fontFamily: fonts.PoppinsRegular,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 5,
        paddingHorizontal: 12,
        marginBottom: 10,
        height: 48,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    searchIcon: {
        marginRight: 8,
        width: 28,
        height: 28
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#000',
        fontFamily: fonts.PoppinsRegular,
    },
    searchLoader: {
        marginLeft: 8,
    },
});

export default HomeHeader;
