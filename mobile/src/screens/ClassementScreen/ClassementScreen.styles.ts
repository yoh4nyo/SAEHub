// Regroupe les styles utilises par l'ecran de classement.
import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';
import { FONTS } from '../../theme/typography';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  shapeTop: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#efe7f4',
    top: -90,
    right: -70,
  },
  shapeBottom: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: '#ead9c2',
    bottom: -60,
    left: -50,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 10,
  },
  backBtn: {
    marginRight: 12,
  },
  backArrow: {
    fontSize: 24,
    fontFamily: FONTS.bold,
    color: COLORS.black,
  },
  headerTitle: {
    fontSize: 27,
    fontFamily: FONTS.bold,
    color: COLORS.black,
  },
  headerSub: {
    fontSize: 13,
    color: COLORS.gray,
    fontFamily: FONTS.regular,
  },
  errorText: {
    marginHorizontal: 18,
    marginBottom: 8,
    color: '#9d2020',
    fontFamily: FONTS.semiBold,
  },
  infoBox: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: '#f7f4f7',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ddd3db',
    padding: 14,
    marginBottom: 12,
  },
  infoIconWrap: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  infoIcon: {
    color: COLORS.lightGray,
    fontFamily: FONTS.bold,
    fontSize: 13,
  },
  infoText: {
    flex: 1,
    color: COLORS.gray,
    fontFamily: FONTS.regular,
    fontSize: 13,
    lineHeight: 19,
  },
  loadingIndicator: {
    marginTop: 40,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 26,
  },
  card: {
    backgroundColor: '#f7f4f7',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ddd3db',
    padding: 14,
    marginBottom: 12,
  },
  rowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  rankBadge: {
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  rankClassic: {
    backgroundColor: COLORS.black,
  },
  rankGold: {
    backgroundColor: '#b8922e',
  },
  rankSilver: {
    backgroundColor: '#6b7785',
  },
  rankBronze: {
    backgroundColor: '#8d614f',
  },
  rankText: {
    color: '#fff',
    fontFamily: FONTS.bold,
    fontSize: 12,
  },
  yearTag: {
    fontSize: 12,
    color: COLORS.gray,
    fontFamily: FONTS.semiBold,
  },
  name: {
    fontSize: 18,
    color: COLORS.black,
    fontFamily: FONTS.bold,
    marginBottom: 2,
  },
  referent: {
    fontSize: 13,
    color: COLORS.gray,
    fontFamily: FONTS.regular,
    marginBottom: 12,
  },
  notesRow: {
    flexDirection: 'row',
    gap: 8,
  },
  notePill: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd3db',
    paddingVertical: 9,
    paddingHorizontal: 12,
    backgroundColor: '#f0edf0',
  },
  notePillStrong: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 12,
    backgroundColor: COLORS.black,
  },
  noteLabel: {
    fontSize: 12,
    color: COLORS.gray,
    fontFamily: FONTS.semiBold,
    marginBottom: 2,
  },
  noteValue: {
    fontSize: 16,
    color: COLORS.black,
    fontFamily: FONTS.bold,
  },
  noteLabelStrong: {
    fontSize: 12,
    color: '#d9d9d9',
    fontFamily: FONTS.semiBold,
    marginBottom: 2,
  },
  noteValueStrong: {
    fontSize: 16,
    color: COLORS.lightGray,
    fontFamily: FONTS.bold,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 14,
    color: COLORS.gray,
    fontFamily: FONTS.regular,
  },
});

export default styles;