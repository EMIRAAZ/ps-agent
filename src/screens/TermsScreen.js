import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Animated,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fonts } from '../../styles/fonts';

const THUMB_MIN_HEIGHT = 30;

const TermsCondiScreen = () => {


  const scrollY = useRef(new Animated.Value(0)).current;
  const [contentHeight, setContentHeight] = useState(1);
  const [scrollViewHeight, setScrollViewHeight] = useState(0);


  const thumbHeight = scrollY.interpolate({
    inputRange: [0, Math.max(contentHeight - scrollViewHeight, 1)],
    outputRange: [
      THUMB_MIN_HEIGHT,
      Math.max((scrollViewHeight / contentHeight) * scrollViewHeight, THUMB_MIN_HEIGHT),
    ],
    extrapolate: 'clamp',
  });

  const translateY = scrollY.interpolate({
    inputRange: [0, Math.max(contentHeight - scrollViewHeight, 1)],
    outputRange: [0, scrollViewHeight - THUMB_MIN_HEIGHT],
    extrapolate: 'clamp',
  });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }} edges={['top', 'left', 'right']}>
      <View style={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Terms and Conditions</Text>
        </View>
        <View style={styles.scrollContainer}>
          <Animated.ScrollView
            style={styles.scrollView}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { y: scrollY } } }],
              { useNativeDriver: false }
            )}
            scrollEventThrottle={16}
            onContentSizeChange={(_, height) => setContentHeight(height)}
            onLayout={(e) => setScrollViewHeight(e.nativeEvent.layout.height)}
          >


            <Text style={styles.title}>1. INTRODUCTION AND PURPOSE</Text>


            <Text style={styles.blogContent}>This Agreement (“Agreement”) governs the relationship between PropertySeller, a
              PropTech platform owned and managed by Emiraaz Technologies LLC (“the Company”),
              and its registered real estate agents (“Agents”) who use the PS Agent App - a lead
              management and sales platform that enables agents to efficiently receive, manage, and
              track real estate client leads in the UAE.</Text>

            <Text style={styles.blogContent}>By accessing and using the PS Agent App, Agents agree to comply fully with these Terms
              and Conditions, all applicable laws of the United Arab Emirates, and ethical standards
              expected from professionals representing PropertySeller and Emiraaz Technologies LLC.</Text>


            <Text style={styles.title}>2. PURPOSE OF THE PLATFORM:</Text>
            <Text style={styles.blogContent}>The PS Agent App is designed to:</Text>
            <View style={{ flexDirection: "column", marginBottom: 30 }}>
              <Text style={styles.subContent}>a) Automatically assign and distribute verified real estate leads to registered Agents.</Text>
              <Text style={styles.subContent}>b) Help Agents manage client communication, track lead progress, and improve sales efficiency.</Text>
              <Text style={styles.subContent}>c) Facilitate transparent and measurable performance tracking for both Agents and the Company.</Text>
              <Text style={styles.subContent}>d) The app is exclusively for real estate sales and property buying activities, not for rental transactions or unrelated services.</Text>
            </View>


            <Text style={styles.title}>3. LEAD ASSIGNMENT</Text>
            <Text style={styles.blogContent}>3.1 All leads are automatically assigned by the system based on internal algorithms and
              Agent performance parameters.</Text>
            <Text style={styles.blogContent}>3.2 Leads are not manually qualified before assignment - all Agents must approach every
              lead as a genuine opportunity.</Text>
            <Text style={styles.blogContent}>3.3 If an Agent is unavailable due to illness, personal reasons, or leave, they must mark themselves as “Unavailable” within the app. Doing so temporarily pauses new lead
              assignments for the duration of unavailability.</Text>
            <Text
            style={styles.blogContent}
            >
              Agents who fail to mark unavailability but ignore assigned leads will be subject to
              performance penalties.
            </Text>
            <Text
            style={styles.blogContent}
            >
              Leads assigned through the system are exclusive to the designated Agent during the
              active assignment period. Sharing, transferring, or redistributing leads to another party is
              strictly prohibited.
            </Text>

            <Text style={styles.title}>4. RESPONSE REQUIREMENTS</Text>
            <Text style={styles.blogContent}>4.1 Agents must contact every assigned lead promptly, ideally within minutes of receiving it.</Text>
            <Text style={styles.blogContent}>4.2 Contact should be made via phone, WhatsApp, or other approved communication channels.</Text>


            <Text style={styles.blogContent}>4.3 If an Agent fails to respond to 10–20 consecutive leads, the system will automatically suspend new lead assignments until performance improves.</Text>
            <Text style={styles.blogContent}>4.4 Consistent responsiveness and lead follow-up will directly influence the Agent’s future lead priority and visibility.</Text>

            <Text style={styles.title}>5. TECHNICAL MONITORING AND PERFORMANCE TRACKING</Text>
            <Text style={styles.blogContent}>5.1 The PS Agent App incorporates advanced monitoring technology to ensure
              transparency, data accuracy, and compliance.</Text>
            <Text
              style={styles.blogContent}
            >
              5.2 The system will automatically track and log:
            </Text>
            <Text
              style={styles.blogContent}

            >All calls made through or linked to the app,</Text>
            <Text
              style={styles.blogContent}

            >Chat messages and conversation summaries with leads,</Text>
            <Text
              style={styles.blogContent}

            >Lead response times, follow-up frequency, and closing performance,</Text>
            <Text
              style={styles.blogContent}

            >Login frequency and activity duration.</Text>

            <Text
              style={styles.blogContent}

            >
              5.3 Conversations with leads may be recorded, transcribed, and analyzed
              using keyword recognition software to assess professionalism, responsiveness,
              and adherence to company standards.
            </Text>
            <Text
              style={styles.blogContent}
            >
              5.4 Agents explicitly consent to such monitoring and acknowledge that all
              communication data may be reviewed by the PropertySeller management team for
              training, compliance, or quality assurance purposes.
            </Text>

            <Text
              style={styles.blogContent}

            >
              5.5 All monitoring and recordings are conducted in compliance with applicable UAE
              privacy laws and internal company policies.
            </Text>





            <Text style={styles.title}>6. LOGIN AND ACCESS CONTROL</Text>
            <Text style={styles.blogContent}>6.1 Each Agent will be provided with a unique login credential linked to one verified device.</Text>

            <Text style={styles.blogContent}>6.2 Multiple logins or device changes are not permitted unless authorized by the
              PropertySeller management team.</Text>
            <Text
              style={styles.blogContent}
            >
              6.3 Agents must remain logged in at all times.
            </Text>
            <Text
              style={styles.blogContent}
            >
              6.4 If an Agent logs out or uninstalls the app, they may lose access to their account, and
              reinstatement will require contacting the PropertySeller management team for verification
              and reactivation.
            </Text>
            <Text style={styles.blogContent}>6.5 Unauthorized sharing of login credentials or account details is strictly prohibited and
              may result in immediate termination of account access.</Text>



            <Text style={styles.title}>7. AGENT CONDUCT AND ETHICAL STANDARDS</Text>
            <Text style={styles.blogContent}>7.1 Agents represent PropertySeller and Emiraaz Technologies LLC in every client interaction.</Text>


            <Text style={styles.blogContent}>7.2 Agents must maintain high ethical standards, including:</Text>
            <Text style={styles.blogContent}>Honesty, transparency, and professionalism in all communications,</Text>
            <Text style={styles.blogContent}>Respectful conduct towards clients, developers, and other agents,</Text>
            <Text style={styles.blogContent}>No use of misleading, aggressive, or unethical sales tactics,</Text>
            <Text style={styles.blogContent}>Strict confidentiality regarding client data and company information.</Text>

            <Text style={styles.blogContent}>Misrepresenting property details or making false claims,</Text>
            <Text style={styles.blogContent}>Sharing confidential leads or company data with third parties,</Text>
            <Text style={styles.blogContent}>Sharing confidential leads or company data with third parties,</Text>
            <Text style={styles.blogContent}>Engaging in any act that may harm the reputation of PropertySeller or Emiraaz
              Technologies LLC.
              7.4 Any verified breach of ethics, misconduct, or client complaint may lead to
              disciplinary action, including suspension or permanent termination.</Text>


            

            <Text style={styles.title}>8. DATA PRIVACY AND CONFIDENTIALITY</Text>
            <Text style={styles.blogContent}>8.1 All client data, communication logs, and lead information are the exclusive property of
PropertySeller and Emiraaz Technologies LLC.</Text>
            <Text style={styles.blogContent}>8.2 Agents agree not to copy, export, or store client data outside the PS Agent App.</Text>
            <Text style={styles.blogContent}>8.3 Agents must comply with UAE data protection laws and the company’s confidentiality
standards.</Text>
            <Text style={styles.blogContent}>8.4 Breach of confidentiality, data leakage, or misuse of information may result in legal
action.</Text>


            <Text style={styles.title}>9. LIMITATION OF LIABILITY</Text>
            <Text style={styles.blogContent}>9.1 PropertySeller and Emiraaz Technologies LLC shall not be liable for any losses, missed
opportunities, or damages arising from technical malfunctions, app downtime, or lead
inaccuracy.</Text>
<Text
style={styles.blogContent}
>
9.2 The company provides leads on a best-effort basis and does not guarantee conversion
or success.

</Text>
<Text>

  9.3 Agents are responsible for their independent communication costs, client negotiations,
and deal outcomes.
</Text>

            <Text style={styles.title}>10. SUSPENSION AND TERMINATION</Text>
            <Text style={styles.blogContent}>
              10.1 The company reserves the right to suspend or terminate an Agent’s account without
prior notice for:
            </Text>
            <Text
            style={styles.blogContent}
            >
              Repeated non-responsiveness,
            </Text>

            <Text
            style={styles.blogContent}
            
            >
Misuse of client data or unethical conduct,

            </Text>
            <Text
            style={styles.blogContent}

            >
              Technical manipulation or policy violation,
            </Text>

            <Text
                        style={styles.blogContent}

            >
              Logging in from unauthorized devices.
10.2 Upon termination, the Agent’s data and lead access will be permanently
revoked.
            </Text>

            <Text style={styles.title}>11. AMENDMENTS</Text>
            <Text style={styles.blogContent}>The Company reserves the right to modify or update these Terms and Conditions at any
time. Notification of substantial updates will be sent via email or in-app alerts. Continued use
after notification constitutes acceptance of the updated terms.</Text>

            <Text style={styles.title}>12. GOVERNING LAW</Text>
            <Text style={styles.blogContent}>
              These Terms and Conditions are governed by and construed under the laws of the United
Arab Emirates, applicable within all the Emirates of UAE.
            </Text>

            <Text style={styles.title}>13. CONTACT INFORMATION</Text>
            <Text style={styles.blogContent}>For any concerns, reinstatements, or clarifications regarding these Terms:
PropertySeller / Emiraaz Technologies LLC</Text>

            <Text style={styles.blogContent}> Email: info@propertyseller.com</Text>

       
          </Animated.ScrollView>

          {/* Custom Scrollbar */}
          <View style={styles.scrollbarTrack}>
            <Animated.View
              style={[
                styles.scrollbarThumb,
                {
                  height: thumbHeight,
                  transform: [{ translateY }],
                },
              ]}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default TermsCondiScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 5,
  },
  header: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: fonts.PoppinsSemiBold,
    color: '#000',
    textAlign: 'center',
  },
  subContent: {
    color: '#333',
    fontFamily: fonts.PoppinsRegular,
    fontSize: 14,
    lineHeight:28,
    paddingHorizontal: 12,
    paddingBottom: 12,

  },
  title: {
    fontSize: 20,
    fontFamily: fonts.PoppinsSemiBold,
    paddingHorizontal: 12,
    paddingBottom: 10,
    paddingTop: 20,
    // paddingVertical:12,
    color: '#000',
  },
  blogContent: {
    fontFamily: fonts.PoppinsRegular,
    fontSize: 14,
    lineHeight: 28,
    paddingHorizontal: 12,
    paddingBottom: 12,
    // paddingTop: 10,
  },
  scrollContainer: {
    flex: 1,
    flexDirection: 'row',
    position: 'relative',
  },
  scrollView: {
    flex: 1,
  },
  scrollbarTrack: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: '#f0f0f0',
    borderRadius: 2,
  },
  scrollbarThumb: {
    width: 4,
    backgroundColor: '#000',
    borderRadius: 2,
  },
});
