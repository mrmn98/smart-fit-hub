// فرمت‌دهنده‌های مختلف

export const formatPhone = (phone: string): string => {
  return phone.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDate('fa-IR');
};

export const generateAthleteCode = (): string => {
  return 'ATH-' + Math.random().toString(36).substr(2, 8).toUpperCase();
};

export const generateCoachCode = (): string => {
  return 'COA-' + Math.random().toString(36).substr(2, 8).toUpperCase();
};

// پیشنهاد برنامه بر اساس مشخصات
export const suggestProgram = (height: number, weight: number, goal: string) => {
  const bmi = weight / ((height / 100) ** 2);
  
  if (bmi < 18.5) {
    return 'برنامه افزایش وزن و عضله‌سازی';
  } else if (bmi >= 18.5 && bmi < 25) {
    return 'برنامه تناسب اندام و حفظ وزن';
  } else {
    return 'برنامه کاهش وزن و چربی‌سوزی';
  }
};