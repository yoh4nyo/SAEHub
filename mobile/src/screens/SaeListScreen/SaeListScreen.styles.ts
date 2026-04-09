// Regroupe les styles utilises par l'ecran de liste des SAE.
import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';
import { FONTS } from '../../theme/typography';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  shapeTopRight: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#efe7f4',
    top: -80,
    right: -60,
  },
  shapeBottomLeft: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#ead9c2',
    bottom: -50,
    left: -50,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 4,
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
    fontSize: 26,
    fontFamily: FONTS.bold,
    color: COLORS.black,
  },
  headerSub: {
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.gray,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 4,
    gap: 8,
  },
  filterBtn: {
    backgroundColor: '#f7f4f7',
    minHeight: 38,
    paddingVertical: 9,
    paddingHorizontal: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd3db',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  filterBtnActive: {
    backgroundColor: COLORS.black,
    borderColor: COLORS.black,
  },
  filterText: {
    fontFamily: FONTS.semiBold,
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.black,
  },
  filterTextActive: {
    color: COLORS.lightGray,
  },
  searchWrap: {
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 6,
  },
  searchInput: {
    backgroundColor: '#f7f4f7',
    borderWidth: 1,
    borderColor: '#ddd3db',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: COLORS.black,
    fontFamily: FONTS.regular,
  },
  errorText: {
    margin: 18,
    color: '#9d2020',
    fontFamily: FONTS.semiBold,
  },
  loadingIndicator: {
    marginTop: 40,
  },
  listContent: {
    padding: 18,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#f7f4f7',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ddd3db',
    padding: 16,
    marginBottom: 12,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  badge: {
    backgroundColor: COLORS.black,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  badgeText: {
    color: COLORS.lightGray,
    fontFamily: FONTS.bold,
    fontSize: 12,
  },
  semTag: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: COLORS.gray,
  },
  cardTitle: {
    fontSize: 17,
    color: COLORS.black,
    fontFamily: FONTS.bold,
    marginBottom: 4,
  },
  cardRef: {
    fontSize: 13,
    color: COLORS.gray,
    fontFamily: FONTS.regular,
    marginBottom: 4,
  },
  cardDomain: {
    fontSize: 13,
    color: COLORS.black,
    fontFamily: FONTS.semiBold,
    marginBottom: 10,
  },
  cardBottom: {
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: '#ded6dc',
    paddingTop: 10,
  },
  voirDetail: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: COLORS.black,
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