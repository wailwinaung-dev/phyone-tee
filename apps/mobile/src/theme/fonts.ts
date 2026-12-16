import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';

import { NotoSansMyanmar_400Regular } from '@expo-google-fonts/noto-sans-myanmar/400Regular';
import { NotoSansMyanmar_500Medium } from '@expo-google-fonts/noto-sans-myanmar/500Medium';
import { NotoSansMyanmar_600SemiBold } from '@expo-google-fonts/noto-sans-myanmar/600SemiBold';
import { NotoSansMyanmar_700Bold } from '@expo-google-fonts/noto-sans-myanmar/700Bold';

export const fonts = {
  InterRegular: Inter_400Regular,
  InterMedium: Inter_500Medium,
  InterSemiBold: Inter_600SemiBold,
  InterBold: Inter_700Bold,

  MyanmarRegular: NotoSansMyanmar_400Regular,
  MyanmarMedium: NotoSansMyanmar_500Medium,
  MyanmarSemiBold: NotoSansMyanmar_600SemiBold,
  MyanmarBold: NotoSansMyanmar_700Bold,
} as const;