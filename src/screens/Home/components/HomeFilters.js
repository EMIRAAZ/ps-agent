import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { fonts } from '../../../../styles/fonts';

const HomeFilters = ({
    emirates,
    cities,
    developers,
    category,
    types,
    selectedEmirate,
    selectedCity,
    selectedCategory,
    selectedType,
    selectedDeveloper,
    loadingEmirates,
    loadingCities,
    loadingDevelopers,
    loadingCategories,
    setSelectedEmirate,
    setSelectedCity,
    setSelectedCategory,
    setSelectedType,
    setSelectedDeveloper
}) => {
    return (
        <>
            <View style={styles.filterRow}>
                <Dropdown
                    style={styles.filterDropdown}
                    placeholderStyle={styles.filterDropdownText}
                    selectedTextStyle={[styles.filterDropdownText, { color: '#000' }]}
                    data={emirates}
                    maxHeight={300}
                    labelField="label"
                    valueField="value"
                    placeholder={loadingEmirates ? "Loading emirates..." : "Select Emirate"}
                    value={selectedEmirate}
                    onChange={item => setSelectedEmirate(item.value)}
                    renderRightIcon={() => (
                        loadingEmirates ? (
                            <ActivityIndicator size="small" color="#000" />
                        ) : (
                            <Text style={styles.dropdownArrow}>▼</Text>
                        )
                    )}
                    disable={loadingEmirates}
                    itemTextStyle={{ fontFamily: fonts.PoppinsRegular, fontSize: 14 }}
                />

                <Dropdown
                    style={styles.filterDropdown}
                    placeholderStyle={styles.filterDropdownText}
                    selectedTextStyle={[styles.filterDropdownText, { color: '#000' }]}
                    data={cities}
                    maxHeight={300}
                    labelField="label"
                    search={true}
                    valueField="value"
                    placeholder="Cities"
                    value={selectedCity}
                    onChange={item => setSelectedCity(item.value)}
                    renderRightIcon={() => (
                        <Text style={styles.dropdownArrow}>▼</Text>
                    )}
                    itemTextStyle={{ fontFamily: fonts.PoppinsRegular, fontSize: 14 }}
                />
            </View>

            <View style={styles.filterRow}>
                <Dropdown
                    style={styles.filterDropdown}
                    placeholderStyle={styles.filterDropdownText}
                    selectedTextStyle={[styles.filterDropdownText, { color: '#000' }]}
                    data={category}
                    maxHeight={300}
                    labelField="label"
                    valueField="value"
                    placeholder={loadingCategories ? "Loading Categories..." : "Select Category"}
                    value={selectedCategory}
                    onChange={item => setSelectedCategory(item.value)}
                    renderRightIcon={() => (
                        loadingCategories ? (
                            <ActivityIndicator size="small" color="#000" />
                        ) : (
                            <Text style={styles.dropdownArrow}>▼</Text>
                        )
                    )}
                    disable={loadingCategories}
                    itemTextStyle={{ fontFamily: fonts.PoppinsRegular, fontSize: 14 }}
                />

                <Dropdown
                    style={styles.filterDropdown}
                    placeholderStyle={styles.filterDropdownText}
                    selectedTextStyle={[styles.filterDropdownText, { color: '#000' }]}
                    data={types}
                    maxHeight={300}
                    labelField="label"
                    valueField="value"
                    placeholder="Type"
                    value={selectedType}
                    onChange={item => setSelectedType(item.value)}
                    renderRightIcon={() => (
                        <Text style={styles.dropdownArrow}>▼</Text>
                    )}
                    itemTextStyle={{ fontFamily: fonts.PoppinsRegular, fontSize: 14 }}
                />
            </View>

            <View style={styles.filterRow}>
                <Dropdown
                    style={[styles.filterDropdown, { width: '100%' }]}
                    placeholderStyle={styles.filterDropdownText}
                    selectedTextStyle={[styles.filterDropdownText, { color: '#000' }]}
                    data={developers}
                    search={true}
                    maxHeight={300}
                    labelField="label"
                    valueField="value"
                    placeholder="Developers"
                    value={selectedDeveloper}
                    onChange={item => setSelectedDeveloper(item.value)}
                    renderRightIcon={() => (
                        loadingDevelopers ? (
                            <ActivityIndicator size="small" color="#000" />
                        ) : (
                            <Text style={styles.dropdownArrow}>▼</Text>
                        )
                    )}
                    itemTextStyle={{ fontFamily: fonts.PoppinsRegular, fontSize: 14 }}
                />
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    filterRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    filterDropdown: {
        backgroundColor: '#fff',
        borderRadius: 6,
        paddingHorizontal: 16,
        paddingVertical: 12,
        width: '49%', // Default width for 2-column layout
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    filterDropdownText: {
        fontSize: 14,
        color: '#666',
        fontFamily: fonts.PoppinsRegular,
    },
    dropdownArrow: {
        fontSize: 12,
        color: '#666',
    },
});

export default HomeFilters;
