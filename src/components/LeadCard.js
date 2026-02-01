import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import CallIcon from '../assets/svg/svgicons/Home/CallIcon';
import PenIcon from '../assets/svg/svgicons/Home/PenIcon';
import { fonts } from '../../styles/fonts';

const LeadCard = ({ lead, onCall, onAddNote, onStatusChange }) => {

  const leadStatusChange = [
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


  console.log(lead, 'lead')

  // Map incoming label to value for Dropdown
  const getInitialStatus = () => {
    if (lead.status === 'New') return 'interested';
    const found = leadStatusChange.find(item => item.label === lead.status);
    return found ? found.value : lead.status;
  };

  const [selectedStatus, setSelectedStatus] = useState(getInitialStatus());
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  const handleStatusChange = async (item) => {
    try {
      setSelectedStatus(item.value);
      setIsDropdownVisible(false);

      // Call the parent callback with the new status
      if (onStatusChange) {
        await onStatusChange(lead.id, item.value);
      }
    } catch (error) {
      // Reset to previous status if update fails
      setSelectedStatus((lead.status));
      Alert.alert('Error', 'Failed to update status');
    }
  };

  const getStatusDisplayText = () => {
    console.log(selectedStatus, 'selectedStatus')
    const statusItem = leadStatusChange.find(item => item.value === selectedStatus);
    return statusItem ? statusItem.label : lead.status;
  };

  return (
    <View style={styles.leadCard}>
      {/* Main Content Container */}
      <View style={styles.mainContainer}>
        {/* Left side - Date and Lead Info */}
        <View style={styles.leftContent}>
          <Text style={styles.infoLabel}>
            Date: <Text style={styles.infoValue}>{lead.date}</Text>
          </Text>
          <Text style={styles.infoLabel}>
            Name: <Text style={styles.infoValue}>{lead.name}</Text>
          </Text>
          <Text style={styles.infoLabel}>
            Number: <Text style={styles.infoValue}>{lead.number}</Text>
          </Text>
          <Text style={styles.infoLabel}>
            Project: <Text style={styles.infoValue}>{lead.project}</Text>
          </Text>
          <Text style={styles.infoLabel}>
            Developer: <Text style={styles.infoValue}>{lead.developer}</Text>
          </Text>
        </View>

        {/* Right side - Status and Action Buttons */}
        <View style={styles.rightContent}>
          <View style={[
            styles.statusContainer,
            (lead.isLocked || selectedStatus === 'closed') && { backgroundColor: '#605c5cff' } // change bg color when locked or status is closed
          ]}>
            <Dropdown
              style={styles.statusDropdown}
              placeholderStyle={styles.statusText}
              selectedTextStyle={styles.statusText}
              data={leadStatusChange}
              maxHeight={200}
              labelField="label"
              valueField="value"
              placeholder={getStatusDisplayText()}
              value={selectedStatus}
              onChange={!lead.isLocked ? handleStatusChange : undefined} // disable change
              renderRightIcon={() => (
                <Text style={styles.dropdownArrow}>▼</Text>
              )}
              itemTextStyle={styles.dropdownItemText}
              containerStyle={styles.dropdownContainer}
              showsVerticalScrollIndicator={false}
              disable={lead.isLocked || selectedStatus === 'closed'} // disables dropdown interaction
            />
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.noteButton}
              onPress={() => onAddNote && onAddNote(lead)}
            >
              <PenIcon />
              <Text style={styles.noteButtonText}>Add Note</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.callButton}
              onPress={() => onCall && onCall(lead)}
            >
              <CallIcon />
              <Text style={styles.callButtonText}>Call</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  leadCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  mainContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  leftContent: {
    flex: 1,
    marginRight: 16,
  },
  rightContent: {
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  statusContainer: {
    backgroundColor: '#000',
    borderRadius: 5,
    height: 40,
    width: 125,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  statusDropdown: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  statusText: {
    fontSize: 12,
    color: '#fff',
    fontFamily: fonts.PoppinsMedium,
    textAlign: 'center',
  },
  dropdownArrow: {
    fontSize: 10,
    color: '#fff',
    marginLeft: 4,
  },
  dropdownContainer: {
    borderRadius: 5,
    // borderWidth: 1,
    // borderColor: '#ddd',
    marginTop: 5,
    width: 140,
  },
  dropdownItemText: {
    fontSize: 12,
    fontFamily: fonts.PoppinsRegular,
    color: '#333',
  },
  statusBadge: {
    backgroundColor: '#000',
    borderRadius: 5,
    height: 40,
    width: 125,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  infoLabel: {
    fontSize: 13,
    color: '#000',
    marginBottom: 8,
    fontFamily: fonts.PoppinsBold,
  },
  infoValue: {
    color: '#666',
    fontFamily: fonts.PoppinsRegular,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  noteButton: {
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    height: 60,
    width: 60,
    borderRadius: 6,
    justifyContent: 'center',
  },
  noteButtonText: {
    marginLeft: 4,
    fontSize: 10,
    color: '#666',
    fontFamily: fonts.PoppinsRegular,
  },
  callButton: {
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    height: 60,
    borderRadius: 6,
    width: 60,
    justifyContent: 'center',
  },
  callButtonText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#666',
    fontFamily: fonts.PoppinsRegular,
  },
});

export default LeadCard;
