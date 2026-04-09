// Regroupe les styles utilises par l'ecran de connexion.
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
    backgroundColor: '#ead9c2',
    top: -90,
    right: -60,
  },
  shapeBottom: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#efe7f4',
    bottom: -50,
    left: -40,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#f7f4f7',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#ddd3db',
    padding: 18,
  },
  kicker: {
    fontSize: 13,
    color: COLORS.gray,
    fontFamily: FONTS.semiBold,
    textTransform: 'uppercase',
  },
  title: {
    marginTop: 6,
    fontSize: 30,
    color: COLORS.black,
    fontFamily: FONTS.bold,
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 8,
    fontSize: 14,
    color: COLORS.gray,
    fontFamily: FONTS.regular,
    lineHeight: 20,
  },
  demoHint: {
    marginBottom: 10,
    color: COLORS.black,
    fontFamily: FONTS.semiBold,
    fontSize: 13,
  },
  label: {
    marginBottom: 6,
    marginTop: 10,
    color: COLORS.black,
    fontFamily: FONTS.semiBold,
    fontSize: 14,
  },
  input: {
    backgroundColor: COLORS.lightGray,
    borderWidth: 1,
    borderColor: '#ddd3db',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.black,
    fontFamily: FONTS.regular,
  },
  primaryButton: {
    marginTop: 18,
    backgroundColor: COLORS.black,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.45,
  },
  primaryButtonText: {
    color: COLORS.lightGray,
    fontFamily: FONTS.bold,
    fontSize: 15,
  },
  secondaryButton: {
    marginTop: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd3db',
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: '#ede7dc',
  },
  secondaryButtonText: {
    color: COLORS.black,
    fontFamily: FONTS.semiBold,
    fontSize: 14,
  },
});

export default styles;