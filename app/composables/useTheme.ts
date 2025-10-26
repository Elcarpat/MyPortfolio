export const useTheme = () => {
  const isDark = useState('theme-is-dark', () => true);

  const toggleTheme = () => {
    isDark.value = !isDark.value;
  };

  const backgroundColor = computed(() => 
    isDark.value ? 'bg-background_black' : 'bg-background_white'
  );

  return {
    isDark,
    toggleTheme,
    backgroundColor
  };
};
