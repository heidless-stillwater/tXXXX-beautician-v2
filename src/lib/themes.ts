
export type ThemeMode = 'light' | 'dark';
export type ThemeCategory = 'bespokeThemes' | 'primaryColorsThemes' | 'daisyUIThemes' | 'greyscaleThemes' | 'customThemes';

export interface ThemeDefinition {
  name: string;
  category: ThemeCategory;
  swatchColor?: string;
  light: { [key: string]: string };
  dark: { [key: string]: string };
}

export const defaultTheme = {
    name: 'CoachSync Green',
    mode: 'light' as ThemeMode,
    category: 'bespokeThemes' as ThemeCategory
};

export const bespokeThemes: ThemeDefinition[] = [
  {
    name: 'CoachSync Green',
    category: 'bespokeThemes',
    swatchColor: '145 63% 49%',
    light: { '--background': '135 100% 97%', '--foreground': '240 10% 3.9%', '--card': '0 0% 100%', '--card-foreground': '240 10% 3.9%', '--popover': '0 0% 100%', '--popover-foreground': '240 10% 3.9%', '--primary': '145 63% 49%', '--primary-foreground': '145 50% 98%', '--secondary': '240 4.8% 95.9%', '--secondary-foreground': '240 5.9% 10%', '--muted': '240 4.8% 95.9%', '--muted-foreground': '240 3.8% 46.1%', '--accent': '207 70% 53%', '--accent-foreground': '0 0% 98%', '--destructive': '0 84.2% 60.2%', '--destructive-foreground': '0 0% 98%', '--border': '240 5.9% 90%', '--input': '240 5.9% 90%', '--ring': '145 63% 49%', },
    dark: { '--background': '240 10% 3.9%', '--foreground': '0 0% 98%', '--card': '240 10% 3.9%', '--card-foreground': '0 0% 98%', '--popover': '240 10% 3.9%', '--popover-foreground': '0 0% 98%', '--primary': '145 63% 49%', '--primary-foreground': '145 50% 98%', '--secondary': '240 3.7% 15.9%', '--secondary-foreground': '0 0% 98%', '--muted': '240 3.7% 15.9%', '--muted-foreground': '240 5% 64.9%', '--accent': '207 70% 53%', '--accent-foreground': '0 0% 98%', '--destructive': '0 62.8% 30.6%', '--destructive-foreground': '0 0% 98%', '--border': '240 3.7% 15.9%', '--input': '240 3.7% 15.9%', '--ring': '145 63% 49%', },
  },
  {
    name: 'Ruby & Sky',
    category: 'bespokeThemes',
    swatchColor: '197 71% 73%',
    light: { '--background': '180 50% 99%', '--foreground': '0 0% 27%', '--card': '0 0% 100%', '--card-foreground': '0 0% 27%', '--popover': '0 0% 100%', '--popover-foreground': '0 0% 27%', '--primary': '197 71% 73%', '--primary-foreground': '0 0% 27%', '--secondary': '0 0% 75%', '--secondary-foreground': '0 0% 27%', '--muted': '0 0% 75%', '--muted-foreground': '0 0% 40%', '--accent': '350 100% 88%', '--accent-foreground': '0 0% 27%', '--destructive': '9 100% 64%', '--destructive-foreground': '0 0% 100%', '--border': '0 0% 75%', '--input': '0 0% 75%', '--ring': '197 71% 73%', },
    dark: { '--background': '0 0% 10%', '--foreground': '0 0% 90%', '--card': '0 0% 12%', '--card-foreground': '0 0% 90%', '--popover': '0 0% 12%', '--popover-foreground': '0 0% 90%', '--primary': '197 71% 73%', '--primary-foreground': '0 0% 10%', '--secondary': '0 0% 30%', '--secondary-foreground': '0 0% 90%', '--muted': '0 0% 30%', '--muted-foreground': '0 0% 60%', '--accent': '350 100% 88%', '--accent-foreground': '0 0% 10%', '--destructive': '9 100% 64%', '--destructive-foreground': '0 0% 100%', '--border': '0 0% 30%', '--input': '0 0% 30%', '--ring': '197 71% 73%', },
  },
  {
    name: 'Coolish Slate',
    category: 'bespokeThemes',
    swatchColor: '248 80% 66%',
    light: { '--background': '212 22% 95%', '--foreground': '212 25% 22%', '--card': '0 0% 100%', '--card-foreground': '212 25% 22%', '--popover': '0 0% 100%', '--popover-foreground': '212 25% 22%', '--primary': '248 80% 66%', '--primary-foreground': '0 0% 100%', '--secondary': '211 15% 69%', '--secondary-foreground': '212 25% 22%', '--muted': '211 15% 69%', '--muted-foreground': '211 15% 49%', '--accent': '181 100% 41%', '--accent-foreground': '0 0% 100%', '--destructive': '0 84.2% 60.2%', '--destructive-foreground': '0 0% 98%', '--border': '211 15% 69%', '--input': '211 15% 69%', '--ring': '248 80% 66%', },
    dark: { '--background': '212 22% 15%', '--foreground': '212 22% 85%', '--card': '212 22% 20%', '--card-foreground': '212 22% 85%', '--popover': '212 22% 20%', '--popover-foreground': '212 22% 85%', '--primary': '248 80% 76%', '--primary-foreground': '212 22% 15%', '--secondary': '211 15% 50%', '--secondary-foreground': '212 22% 85%', '--muted': '211 15% 50%', '--muted-foreground': '211 15% 70%', '--accent': '181 100% 51%', '--accent-foreground': '212 22% 15%', '--destructive': '0 84.2% 60.2%', '--destructive-foreground': '0 0% 98%', '--border': '211 15% 50%', '--input': '211 15% 50%', '--ring': '248 80% 76%', },
  },
  {
    name: 'SparkLink Electric',
    category: 'bespokeThemes',
    swatchColor: '195 85% 41%',
    light: {
      '--background': '220 13% 96%',
      '--foreground': '220 9% 10%',
      '--card': '220 13% 96%',
      '--card-foreground': '220 9% 10%',
      '--popover': '220 13% 96%',
      '--popover-foreground': '220 9% 10%',
      '--primary': '195 85% 41%',
      '--primary-foreground': '356 100% 97%',
      '--secondary': '220 13% 91%',
      '--secondary-foreground': '220 9% 10%',
      '--muted': '220 13% 91%',
      '--muted-foreground': '220 9% 45%',
      '--accent': '38 92% 50%',
      '--accent-foreground': '38 92% 5%',
      '--destructive': '0 84.2% 60.2%',
      '--destructive-foreground': '0 0% 98%',
      '--border': '220 13% 88%',
      '--input': '220 13% 88%',
      '--ring': '195 85% 41%',
    },
    dark: {
      '--background': '220 9% 10%',
      '--foreground': '220 13% 96%',
      '--card': '220 9% 10%',
      '--card-foreground': '220 13% 96%',
      '--popover': '220 9% 10%',
      '--popover-foreground': '220 13% 96%',
      '--primary': '195 85% 41%',
      '--primary-foreground': '356 100% 97%',
      '--secondary': '220 13% 15%',
      '--secondary-foreground': '220 13% 96%',
      '--muted': '220 13% 15%',
      '--muted-foreground': '220 9% 55%',
      '--accent': '38 92% 50%',
      '--accent-foreground': '38 92% 5%',
      '--destructive': '0 62.8% 30.6%',
      '--destructive-foreground': '0 0% 98%',
      '--border': '220 13% 20%',
      '--input': '220 13% 20%',
      '--ring': '195 85% 41%',
    },
  },
];

export const primaryColorsThemes: ThemeDefinition[] = [
    { name: 'Red', category: 'primaryColorsThemes', swatchColor: '0 72% 51%', light: { '--primary': '0 72% 51%', '--accent': '0 86% 97%' }, dark: { '--primary': '0 72% 51%', '--accent': '0 86% 15%' } },
    { name: 'Orange', category: 'primaryColorsThemes', swatchColor: '25 95% 53%', light: { '--primary': '25 95% 53%', '--accent': '25 86% 97%' }, dark: { '--primary': '25 95% 53%', '--accent': '25 86% 15%' } },
    { name: 'Amber', category: 'primaryColorsThemes', swatchColor: '45 93% 47%', light: { '--primary': '45 93% 47%', '--accent': '45 86% 97%' }, dark: { '--primary': '45 93% 47%', '--accent': '45 86% 15%' } },
    { name: 'Yellow', category: 'primaryColorsThemes', swatchColor: '54 96% 50%', light: { '--primary': '54 96% 50%', '--accent': '54 86% 97%' }, dark: { '--primary': '54 96% 50%', '--accent': '54 86% 15%' } },
    { name: 'Lime', category: 'primaryColorsThemes', swatchColor: '84 79% 44%', light: { '--primary': '84 79% 44%', '--accent': '84 86% 97%' }, dark: { '--primary': '84 79% 44%', '--accent': '84 86% 15%' } },
    { name: 'Green', category: 'primaryColorsThemes', swatchColor: '142 76% 36%', light: { '--primary': '142 76% 36%', '--accent': '142 86% 97%' }, dark: { '--primary': '142 76% 36%', '--accent': '142 86% 15%' } },
    { name: 'Emerald', category: 'primaryColorsThemes', swatchColor: '158 79% 41%', light: { '--primary': '158 79% 41%', '--accent': '158 86% 97%' }, dark: { '--primary': '158 79% 41%', '--accent': '158 86% 15%' } },
    { name: 'Teal', category: 'primaryColorsThemes', swatchColor: '173 80% 40%', light: { '--primary': '173 80% 40%', '--accent': '173 86% 97%' }, dark: { '--primary': '173 80% 40%', '--accent': '173 86% 15%' } },
    { name: 'Cyan', category: 'primaryColorsThemes', swatchColor: '190 95% 48%', light: { '--primary': '190 95% 48%', '--accent': '190 86% 97%' }, dark: { '--primary': '190 95% 48%', '--accent': '190 86% 15%' } },
    { name: 'Sky', category: 'primaryColorsThemes', swatchColor: '199 98% 52%', light: { '--primary': '199 98% 52%', '--accent': '199 86% 97%' }, dark: { '--primary': '199 98% 52%', '--accent': '199 86% 15%' } },
    { name: 'Blue', category: 'primaryColorsThemes', swatchColor: '217 91% 60%', light: { '--primary': '217 91% 60%', '--accent': '217 86% 97%' }, dark: { '--primary': '217 91% 60%', '--accent': '217 86% 15%' } },
    { name: 'Indigo', category: 'primaryColorsThemes', swatchColor: '239 84% 67%', light: { '--primary': '239 84% 67%', '--accent': '239 86% 97%' }, dark: { '--primary': '239 84% 67%', '--accent': '239 86% 15%' } },
    { name: 'Violet', category: 'primaryColorsThemes', swatchColor: '259 93% 68%', light: { '--primary': '259 93% 68%', '--accent': '259 86% 97%' }, dark: { '--primary': '259 93% 68%', '--accent': '259 86% 15%' } },
    { name: 'Purple', category: 'primaryColorsThemes', swatchColor: '271 91% 65%', light: { '--primary': '271 91% 65%', '--accent': '271 86% 97%' }, dark: { '--primary': '271 91% 65%', '--accent': '271 86% 15%' } },
    { name: 'Fuchsia', category: 'primaryColorsThemes', swatchColor: '291 89% 65%', light: { '--primary': '291 89% 65%', '--accent': '291 86% 97%' }, dark: { '--primary': '291 89% 65%', '--accent': '291 86% 15%' } },
    { name: 'Pink', category: 'primaryColorsThemes', swatchColor: '322 95% 61%', light: { '--primary': '322 95% 61%', '--accent': '322 86% 97%' }, dark: { '--primary': '322 95% 61%', '--accent': '322 86% 15%' } },
    { name: 'Rose', category: 'primaryColorsThemes', swatchColor: '341 96% 61%', light: { '--primary': '341 96% 61%', '--accent': '341 86% 97%' }, dark: { '--primary': '341 96% 61%', '--accent': '341 86% 15%' } },
];

export const daisyUIThemes: ThemeDefinition[] = [
  { name: 'Cupcake', category: 'daisyUIThemes', swatchColor: '335 60% 50%', light: { '--primary': '335 60% 50%', '--accent': '335 60% 95%' }, dark: { '--primary': '335 60% 50%', '--accent': '335 60% 15%' } },
  { name: 'Bumblebee', category: 'daisyUIThemes', swatchColor: '43 96% 56%', light: { '--primary': '43 96% 56%', '--accent': '43 96% 95%' }, dark: { '--primary': '43 96% 56%', '--accent': '43 96% 15%' } },
  { name: 'Corporate', category: 'daisyUIThemes', swatchColor: '215 25% 27%', light: { '--primary': '215 25% 27%', '--accent': '215 25% 95%' }, dark: { '--primary': '215 25% 27%', '--accent': '215 25% 15%' } },
  { name: 'Synthwave', category: 'daisyUIThemes', swatchColor: '252 82% 62%', light: { '--primary': '252 82% 62%', '--accent': '303 82% 62%' }, dark: { '--primary': '252 82% 62%', '--accent': '303 82% 20%' } },
  { name: 'Retro', category: 'daisyUIThemes', swatchColor: '45 89% 62%', light: { '--primary': '45 89% 62%', '--accent': '35 89% 95%' }, dark: { '--primary': '45 89% 62%', '--accent': '35 89% 15%' } },
  { name: 'Valentine', category: 'daisyUIThemes', swatchColor: '313 77% 65%', light: { '--primary': '313 77% 65%', '--accent': '313 77% 95%' }, dark: { '--primary': '313 77% 65%', '--accent': '313 77% 15%' } },
];

export const greyscaleThemes: ThemeDefinition[] = [
  { name: 'Charcoal', category: 'greyscaleThemes', swatchColor: '0 0% 25%', light: { '--primary': '0 0% 25%', '--accent': '0 0% 85%' }, dark: { '--primary': '0 0% 70%', '--accent': '0 0% 20%' } },
  { name: 'Slate', category: 'greyscaleThemes', swatchColor: '210 10% 40%', light: { '--primary': '210 10% 40%', '--accent': '210 10% 80%' }, dark: { '--primary': '210 10% 60%', '--accent': '210 10% 20%' } },
  { name: 'Stone', category: 'greyscaleThemes', swatchColor: '30 5% 50%', light: { '--primary': '30 5% 50%', '--accent': '30 5% 90%' }, dark: { '--primary': '30 5% 65%', '--accent': '30 5% 20%' } },
];

export const customThemes: ThemeDefinition[] = [
    {
      name: 'Azure Gleam',
      category: 'customThemes',
      swatchColor: '217 91% 60%',
      light: { '--background': '210 17% 98%', '--foreground': '215 28% 17%', '--card': '0 0% 100%', '--card-foreground': '215 28% 17%', '--popover': '0 0% 100%', '--popover-foreground': '215 28% 17%', '--primary': '217 91% 60%', '--primary-foreground': '0 0% 100%', '--secondary': '215 14% 55%', '--secondary-foreground': '215 28% 17%', '--muted': '215 14% 55%', '--muted-foreground': '215 14% 45%', '--accent': '217 86% 97%', '--accent-foreground': '0 0% 100%', '--destructive': '5 81% 57%', '--destructive-foreground': '0 0% 100%', '--border': '215 14% 55%', '--input': '215 14% 55%', '--ring': '207 68% 54%', },
      dark: { '--background': '215 28% 17%', '--foreground': '210 17% 98%', '--card': '215 28% 17%', '--card-foreground': '210 17% 98%', '--popover': '215 28% 17%', '--popover-foreground': '210 17% 98%', '--primary': '217 91% 60%', '--primary-foreground': '0 0% 100%', '--secondary': '215 14% 35%', '--secondary-foreground': '210 17% 98%', '--muted': '215 14% 35%', '--muted-foreground': '215 14% 65%', '--accent': '217 86% 15%', '--accent-foreground': '0 0% 100%', '--destructive': '5 81% 57%', '--destructive-foreground': '0 0% 100%', '--border': '215 14% 35%', '--input': '215 14% 35%', '--ring': '207 68% 54%', },
    },
    {
      name: 'Emerald Echo',
      category: 'customThemes',
      swatchColor: '145 63% 49%',
      light: { '--background': '135 100% 97%', '--foreground': '240 10% 3.9%', '--card': '0 0% 100%', '--card-foreground': '240 10% 3.9%', '--popover': '0 0% 100%', '--popover-foreground': '240 10% 3.9%', '--primary': '145 63% 49%', '--primary-foreground': '145 50% 98%', '--secondary': '240 4.8% 95.9%', '--secondary-foreground': '240 5.9% 10%', '--muted': '240 4.8% 95.9%', '--muted-foreground': '240 3.8% 46.1%', '--accent': '207 70% 53%', '--accent-foreground': '0 0% 98%', '--destructive': '0 84.2% 60.2%', '--destructive-foreground': '0 0% 98%', '--border': '240 5.9% 90%', '--input': '240 5.9% 90%', '--ring': '145 63% 49%', },
      dark: { '--background': '240 10% 3.9%', '--foreground': '0 0% 98%', '--card': '240 10% 3.9%', '--card-foreground': '0 0% 98%', '--popover': '240 10% 3.9%', '--popover-foreground': '0 0% 98%', '--primary': '145 63% 49%', '--primary-foreground': '145 50% 98%', '--secondary': '240 3.7% 15.9%', '--secondary-foreground': '0 0% 98%', '--muted': '240 3.7% 15.9%', '--muted-foreground': '240 5% 64.9%', '--accent': '207 70% 53%', '--accent-foreground': '0 0% 98%', '--destructive': '0 62.8% 30.6%', '--destructive-foreground': '0 0% 98%', '--border': '240 3.7% 15.9%', '--input': '240 3.7% 15.9%', '--ring': '145 63% 49%', },
    },
    {
      name: 'Arctic Blue',
      category: 'customThemes',
      swatchColor: '207 90% 68%',
      light: { '--background': '207 88% 94%', '--foreground': '224 71.4% 4.1%', '--card': '207 88% 98%', '--card-foreground': '224 71.4% 4.1%', '--popover': '0 0% 100%', '--popover-foreground': '224 71.4% 4.1%', '--primary': '207 90% 68%', '--primary-foreground': '210 20% 98%', '--secondary': '220 14.3% 95.9%', '--secondary-foreground': '220.9 39.3% 11%', '--muted': '220 14.3% 95.9%', '--muted-foreground': '220 8.9% 46.1%', '--accent': '261 46% 63%', '--accent-foreground': '0 0% 100%', '--destructive': '0 84.2% 60.2%', '--destructive-foreground': '0 0% 98%', '--border': '220 13% 91%', '--input': '220 13% 91%', '--ring': '207 90% 68%', },
      dark: { '--background': '224 71.4% 4.1%', '--foreground': '210 20% 98%', '--card': '224 71.4% 4.1%', '--card-foreground': '210 20% 98%', '--popover': '224 71.4% 4.1%', '--popover-foreground': '210 20% 98%', '--primary': '207 90% 68%', '--primary-foreground': '210 20% 98%', '--secondary': '215 27.9% 16.9%', '--secondary-foreground': '210 20% 98%', '--muted': '215 27.9% 16.9%', '--muted-foreground': '217.9 10.6% 64.9%', '--accent': '261 46% 63%', '--accent-foreground': '0 0% 100%', '--destructive': '0 62.8% 30.6%', '--destructive-foreground': '0 0% 98%', '--border': '215 27.9% 16.9%', '--input': '215 27.9% 16.9%', '--ring': '207 90% 68%', },
    },
    {
      name: 'Aqua Marine',
      category: 'customThemes',
      swatchColor: '197 78% 52%',
      light: { '--background': '197 78% 94%', '--foreground': '222.2 47.4% 11.2%', '--card': '0 0% 100%', '--card-foreground': '222.2 47.4% 11.2%', '--popover': '0 0% 100%', '--popover-foreground': '222.2 47.4% 11.2%', '--primary': '197 78% 52%', '--primary-foreground': '0 0% 100%', '--secondary': '197 50% 90%', '--secondary-foreground': '222.2 47.4% 11.2%', '--muted': '197 50% 90%', '--muted-foreground': '215.4 16.3% 46.9%', '--accent': '180 100% 25.1%', '--accent-foreground': '0 0% 100%', '--destructive': '0 84.2% 60.2%', '--destructive-foreground': '0 0% 98%', '--border': '197 50% 88%', '--input': '197 50% 88%', '--ring': '197 78% 52%', },
      dark: { '--background': '222.2 47.4% 11.2%', '--foreground': '210 40% 98%', '--card': '222.2 47.4% 11.2%', '--card-foreground': '210 40% 98%', '--popover': '222.2 47.4% 11.2%', '--popover-foreground': '210 40% 98%', '--primary': '197 78% 52%', '--primary-foreground': '0 0% 100%', '--secondary': '217.2 32.6% 17.5%', '--secondary-foreground': '210 40% 98%', '--muted': '217.2 32.6% 17.5%', '--muted-foreground': '215 20.2% 65.1%', '--accent': '180 100% 35.1%', '--accent-foreground': '0 0% 100%', '--destructive': '0 62.8% 30.6%', '--destructive-foreground': '210 40% 98%', '--border': '217.2 32.6% 17.5%', '--input': '217.2 32.6% 17.5%', '--ring': '197 78% 52%', },
    },
    {
      name: 'Oceanic Teal',
      category: 'customThemes',
      swatchColor: '207 68% 52%',
      light: { '--background': '210 40% 96.1%', '--foreground': '210 25% 28%', '--card': '210 40% 96.1%', '--card-foreground': '210 25% 28%', '--popover': '210 40% 96.1%', '--popover-foreground': '210 25% 28%', '--primary': '207 68% 52%', '--primary-foreground': '210 14% 96%', '--secondary': '0 0% 49%', '--secondary-foreground': '0 0% 98%', '--muted': '210 40% 90%', '--muted-foreground': '215.4 16.3% 46.9%', '--accent': '142 95% 30%', '--accent-foreground': '0 0% 98%', '--destructive': '0 84.2% 60.2%', '--destructive-foreground': '0 0% 98%', '--border': '210 40% 80%', '--input': '210 40% 85%', '--ring': '207 68% 52%', },
      dark: { '--background': '201 100% 14%', '--foreground': '210 14% 96%', '--card': '210 29% 15%', '--card-foreground': '210 14% 96%', '--popover': '210 29% 15%', '--popover-foreground': '210 14% 96%', '--primary': '207 68% 52%', '--primary-foreground': '210 14% 96%', '--secondary': '0 0% 49%', '--secondary-foreground': '0 0% 98%', '--muted': '210 29% 18%', '--muted-foreground': '215.4 16.3% 56.9%', '--accent': '142 95% 30%', '--accent-foreground': '0 0% 98%', '--destructive': '0 84.2% 60.2%', '--destructive-foreground': '0 0% 98%', '--border': '210 29% 25%', '--input': '210 29% 25%', '--ring': '207 68% 52%', },
    },
    {
      name: 'Deep Sea',
      category: 'customThemes',
      swatchColor: '207 68% 52%',
      light: { '--background': '210 40% 96.1%', '--foreground': '210 25% 28%', '--card': '210 40% 96.1%', '--card-foreground': '210 25% 28%', '--popover': '210 40% 96.1%', '--popover-foreground': '210 25% 28%', '--primary': '207 68% 52%', '--primary-foreground': '210 14% 96%', '--secondary': '0 0% 49%', '--secondary-foreground': '0 0% 98%', '--muted': '210 40% 90%', '--muted-foreground': '215.4 16.3% 46.9%', '--accent': '142 95% 30%', '--accent-foreground': '0 0% 98%', '--destructive': '0 84.2% 60.2%', '--destructive-foreground': '0 0% 98%', '--border': '210 40% 80%', '--input': '210 40% 85%', '--ring': '207 68% 52%', },
      dark: { '--background': '208 29% 10%', '--foreground': '210 14% 96%', '--card': '210 29% 15%', '--card-foreground': '210 14% 96%', '--popover': '210 29% 15%', '--popover-foreground': '210 14% 96%', '--primary': '207 68% 52%', '--primary-foreground': '210 14% 96%', '--secondary': '0 0% 49%', '--secondary-foreground': '0 0% 98%', '--muted': '210 29% 18%', '--muted-foreground': '215.4 16.3% 56.9%', '--accent': '142 95% 30%', '--accent-foreground': '0 0% 98%', '--destructive': '0 84.2% 60.2%', '--destructive-foreground': '0 0% 98%', '--border': '210 29% 25%', '--input': '210 29% 25%', '--ring': '207 68% 52%', },
    }
];

export const allThemes: ThemeDefinition[] = [
  ...bespokeThemes,
  ...primaryColorsThemes,
  ...daisyUIThemes,
  ...greyscaleThemes,
  ...customThemes,
];

export const appThemes: Record<ThemeCategory, ThemeDefinition[]> = {
    bespokeThemes,
    primaryColorsThemes,
    daisyUIThemes,
    greyscaleThemes,
    customThemes,
};
