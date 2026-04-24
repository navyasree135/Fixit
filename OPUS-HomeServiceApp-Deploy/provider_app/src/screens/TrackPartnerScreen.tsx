import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, Platform } from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { moderateScale } from '../utils/responsive';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import BackButton from '../components/BackButton';
import OpusAgentLogo from '../components/OpusAgentLogo';
import BottomTab from '../components/BottomTab';
import { useTheme } from '../context/ThemeContext';
import { getCompanyInfo, getNotifications } from '../utils/appState';

const TrackPartnerScreen = () => {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const { colors } = useTheme();
  const [brandName, setBrandName] = useState('Fixit Partner');
  const [notificationCount, setNotificationCount] = useState<number>(0);

  useEffect(() => {
    if (isFocused) {
      setBrandName(getCompanyInfo().companyName || 'Fixit Partner');
      setNotificationCount(getNotifications().length);
    }
  }, [isFocused]);

  return (
    <LinearGradient colors={[colors.primary, colors.primary]} start={{x:0,y:0}} end={{x:0,y:1}} style={styles.gradientBg}>
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView contentContainerStyle={styles.scrollContent} style={{ backgroundColor: colors.background }}>
          {/* Header without offline toggle */}
          <View style={styles.topRow}>
            <OpusAgentLogo />
            <View style={styles.topRightSection}>
              <TouchableOpacity style={styles.bellWrap} onPress={() => navigation.navigate('Notifications')} activeOpacity={0.85}>
                <Ionicons name="notifications" size={moderateScale(18)} color="#ffffff" />
                {notificationCount > 0 ? (
                  <View style={styles.badge}><Text style={styles.badgeText}>{notificationCount > 99 ? '99+' : String(notificationCount)}</Text></View>
                ) : null}
              </TouchableOpacity>
              <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                <View style={styles.avatarDot} />
              </TouchableOpacity>
            </View>
          </View>

          <Text style={[styles.brandName, { color: colors.text }]}>{brandName}</Text>

          <View style={styles.headerRow}>
            <BackButton style={styles.backCircle} color="#ffffff" size={moderateScale(18)} />
            <Text style={[styles.pageTitle, { color: colors.text }]}>Track partner</Text>
          </View>

          {/* Map card mock */}
          <View style={[styles.whiteCard, styles.cardShadow, { height: moderateScale(240), backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }]}>
            <View style={styles.mapIconLeft}><Ionicons name="business" size={20} color="#6B7280" /></View>
            <View style={styles.mapIconBike}><Ionicons name="bicycle" size={20} color="#f59e0b" /></View>
            <View style={styles.mapIconHome}><Ionicons name="home" size={20} color="#10b981" /></View>
            <View style={styles.etaBadge}><Text style={styles.etaText}>ETA: 12 min</Text></View>
          </View>

          {/* Service summary light card */}
          <View style={[styles.softCard, styles.cardShadow, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }]}>
            <View style={styles.softIcon}><Ionicons name="apps" size={20} color="#3B5BFD" /></View>
            <View style={{flex:1}}>
              <Text style={[styles.serviceTitle, { color: colors.text }]}>Medicine Delivery</Text>
              <Text style={[styles.serviceMeta, { color: colors.textSecondary }]}>Order #MD-2024-001</Text>
            </View>
          </View>

          {/* Customer Details */}
          <View style={[styles.whiteCard, styles.cardShadow, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }]}>
            <View style={styles.rowBetween}>
              <Text style={[styles.subHeader, { color: colors.text }]}>Customer Details</Text>
              <TouchableOpacity><Text style={styles.callLink}>Call</Text></TouchableOpacity>
            </View>
            <Text style={[styles.detailRow, { color: colors.textSecondary }]}><Ionicons name="person" size={14} color="#6B7280" />  Rajesh K. • +91 ****8765</Text>
            <Text style={[styles.detailRow, { color: colors.textSecondary }]}><Ionicons name="location" size={14} color="#6B7280" />  123 MG Road, Koramangala, Bangalore - 560034</Text>
            <TouchableOpacity><Text style={styles.copyLink}>Copy Address</Text></TouchableOpacity>
          </View>

          {/* Primary actions */}
          <TouchableOpacity style={styles.orangeBtn} activeOpacity={0.85}>
            <Ionicons name="location" size={16} color="#ffffff" />
            <Text style={styles.orangeBtnText}>Mark as Arrived</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.primaryBtn} activeOpacity={0.85}>
            <Ionicons name="play" size={16} color="#ffffff" />
            <Text style={styles.primaryBtnText}>Completed</Text>
          </TouchableOpacity>

          {/* Bottom actions */}
          <View style={styles.actionRow}>
            <View style={styles.actionItem}>
              <Ionicons name="call" size={18} color="#6B7280" />
              <Text style={styles.actionText}>Call</Text>
            </View>
            <View style={styles.actionItem}>
              <Ionicons name="chatbubble-ellipses" size={18} color="#6B7280" />
              <Text style={styles.actionText}>Chat</Text>
            </View>
            <View style={styles.actionItem}>
              <Ionicons name="alert" size={18} color="#6B7280" />
              <Text style={styles.actionText}>Issue</Text>
            </View>
          </View>
        </ScrollView>
        <BottomTab active={'Home'} />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientBg: { flex:1 },
  container: { flex:1, padding: moderateScale(20) },
  scrollContent: { paddingBottom: moderateScale(140) },
  topRow: { flexDirection:'row', justifyContent:'space-between', alignItems:'flex-start', marginBottom: moderateScale(16) },
  topRightSection: { flexDirection:'row', alignItems:'center' },
  bellWrap: { width: moderateScale(32), height: moderateScale(32), borderRadius: moderateScale(16), backgroundColor:'#13235d', alignItems:'center', justifyContent:'center', marginRight: moderateScale(10), position:'relative' },
  badge: { position:'absolute', top:-6, right:-6, backgroundColor:'#3B5BFD', borderRadius: 8, paddingHorizontal:5, paddingVertical:1 },
  badgeText: { color:'#ffffff', fontSize:10, fontWeight:'700' },
  avatarDot: { width: moderateScale(32), height: moderateScale(32), borderRadius: moderateScale(16), backgroundColor:'#e6e8ff' },
  brandName: { color:'#ffffff', marginTop: moderateScale(12), marginBottom: moderateScale(20), fontSize: moderateScale(28), fontWeight:'700', letterSpacing: moderateScale(1), fontFamily: Platform.OS === 'android' ? 'sans-serif-bold' : undefined },

  headerRow: { flexDirection:'row', alignItems:'center', columnGap: moderateScale(10), marginBottom: moderateScale(12) },
  backCircle: { width: moderateScale(36), height: moderateScale(36), borderRadius: moderateScale(18), backgroundColor:'#3b5bfd', alignItems:'center', justifyContent:'center' },
  pageTitle: { color:'#ffffff', fontWeight:'700', fontSize: moderateScale(18) },

  whiteCard: { backgroundColor:'#ffffff', borderRadius: moderateScale(16), padding: moderateScale(16), marginBottom: moderateScale(14) },
  softCard: { backgroundColor:'#eaf1ff', borderRadius: moderateScale(16), padding: moderateScale(16), marginBottom: moderateScale(14), flexDirection:'row', alignItems:'center' },
  softIcon: { width: moderateScale(44), height: moderateScale(44), borderRadius: moderateScale(12), backgroundColor:'#dbe6ff', alignItems:'center', justifyContent:'center', marginRight: moderateScale(12) },
  cardShadow: { shadowColor:'#000', shadowOpacity:0.08, shadowRadius:8, shadowOffset:{ width:0, height:4 }, elevation:2 },
  etaBadge: { position:'absolute', right: moderateScale(12), top: moderateScale(12), backgroundColor:'#6f9bff', paddingHorizontal: moderateScale(10), paddingVertical: moderateScale(6), borderRadius: moderateScale(16) },
  etaText: { color:'#ffffff', fontWeight:'700', fontSize: moderateScale(12) },
  serviceTitle: { color:'#111827', fontWeight:'700' },
  serviceMeta: { color:'#6B7280', marginTop: 4 },
  rowBetween: { flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom: moderateScale(8) },
  subHeader: { color:'#111827', fontWeight:'700' },
  callLink: { color:'#3B5BFD', fontWeight:'700' },
  detailRow: { color:'#6B7280', marginTop: 6 },
  copyLink: { color:'#3B5BFD', fontWeight:'700', marginTop: 6 },

  orangeBtn: { backgroundColor:'#f97316', borderRadius: moderateScale(12), paddingVertical: moderateScale(14), alignItems:'center', flexDirection:'row', justifyContent:'center', columnGap: moderateScale(8), marginBottom: moderateScale(10) },
  orangeBtnText: { color:'#ffffff', fontWeight:'700' },
  primaryBtn: { backgroundColor:'#3b5bfd', borderRadius: moderateScale(12), paddingVertical: moderateScale(14), alignItems:'center', flexDirection:'row', justifyContent:'center', columnGap: moderateScale(8), marginBottom: moderateScale(14) },
  primaryBtnText: { color:'#ffffff', fontWeight:'700' },

  actionRow: { flexDirection:'row', justifyContent:'space-between' },
  actionItem: { backgroundColor:'#ffffff', borderRadius: moderateScale(14), paddingVertical: moderateScale(16), alignItems:'center', justifyContent:'center', width: '31%' },
  actionText: { color:'#6B7280', marginTop: 6 },

  mapIconLeft: { position:'absolute', left: moderateScale(20), top: moderateScale(24), backgroundColor:'#f1f5f9', width: moderateScale(40), height: moderateScale(40), borderRadius: moderateScale(20), alignItems:'center', justifyContent:'center', elevation:1 },
  mapIconBike: { position:'absolute', left: '45%', top: '40%', backgroundColor:'#fff7ed', width: moderateScale(36), height: moderateScale(36), borderRadius: moderateScale(18), alignItems:'center', justifyContent:'center' },
  mapIconHome: { position:'absolute', right: moderateScale(20), bottom: moderateScale(24), backgroundColor:'#ecfdf5', width: moderateScale(40), height: moderateScale(40), borderRadius: moderateScale(20), alignItems:'center', justifyContent:'center' },
});

export default TrackPartnerScreen;


