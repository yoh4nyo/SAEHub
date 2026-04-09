// Regroupe les styles utilises par l'ecran de detail d'une SAE.
import { StyleSheet } from 'react-native';
import { COLORS } from '../../theme/colors';
import { FONTS } from '../../theme/typography';

const styles = StyleSheet.create({
  wrapper: {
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
    fontSize: 24,
    fontFamily: FONTS.bold,
    color: COLORS.black,
    flex: 1,
  },
  content: {
    padding: 18,
    paddingBottom: 40,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  smallCard: {
    width: '48%',
    backgroundColor: COLORS.lavender,
    borderWidth: 1,
    borderColor: '#ded6dc',
    borderRadius: 10,
    padding: 12,
  },
  smallLabel: {
    fontSize: 12,
    color: COLORS.gray,
    fontFamily: FONTS.semiBold,
    marginBottom: 4,
  },
  smallValue: {
    fontSize: 16,
    color: COLORS.black,
    fontFamily: FONTS.bold,
  },
  section: {
    marginBottom: 14,
    backgroundColor: COLORS.lavender,
    borderWidth: 1,
    borderColor: '#ded6dc',
    padding: 15,
    borderRadius: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: FONTS.semiBold,
    color: COLORS.black,
    marginBottom: 8,
  },
  text: {
    fontSize: 15,
    fontFamily: FONTS.regular,
    color: COLORS.gray,
    lineHeight: 22,
  },
  infoTextStrong: {
    marginTop: 8,
    color: '#444',
  },
  infoTextSecondary: {
    marginTop: 4,
    color: '#444',
  },
  groupCard: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ded6dc',
    backgroundColor: '#f7f2f7',
    marginTop: 10,
  },
  groupTitle: {
    fontSize: 15,
    color: COLORS.black,
    fontFamily: FONTS.bold,
    marginBottom: 4,
  },
  groupMeta: {
    fontSize: 14,
    color: COLORS.gray,
    fontFamily: FONTS.regular,
    marginBottom: 2,
  },
  linkRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    marginTop: 10,
  },
  linkButton: {
    backgroundColor: '#ede7dc',
    borderWidth: 1,
    borderColor: '#ded6dc',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  linkButtonText: {
    color: COLORS.black,
    fontFamily: FONTS.semiBold,
    fontSize: 13,
  },
  galleryItem: {
    width: 180,
    height: 110,
    backgroundColor: '#ddd',
    marginRight: 10,
    borderRadius: 8,
    overflow: 'hidden',
  },
  galleryImage: {
    width: '100%',
    height: '100%',
  },
  galleryCaption: {
    position: 'absolute',
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: '100%',
    color: '#fff',
    fontSize: 10,
    padding: 4,
  },
});

export default styles;