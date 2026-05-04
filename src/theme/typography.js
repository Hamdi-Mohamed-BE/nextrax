import { Colors } from './colors';

export const Typography = {
  h1: { fontSize: 28, fontWeight: '700', color: Colors.textPrimary },
  h2: { fontSize: 22, fontWeight: '700', color: Colors.textPrimary },
  h3: { fontSize: 18, fontWeight: '600', color: Colors.textPrimary },
  body: { fontSize: 14, fontWeight: '400', color: Colors.textPrimary },
  caption: { fontSize: 12, fontWeight: '400', color: Colors.textSecondary },
  label: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
};
